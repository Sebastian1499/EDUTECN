import Seo from '../components/Seo';
import Hero from '../components/Hero';
import TrainingAreas from '../components/TrainingAreas';
import FeatureGrid from '../components/FeatureGrid';
import ProgramsCarousel from '../components/ProgramsCarousel';
import BadgesBar from '../components/BadgesBar';
import CTASection from '../components/CTASection';

export default function Home() {
  return (
    <>
      <Seo
        title="Inicio"
        description="EDUTECN: calidad educativa que enciende sueños e ilumina vidas. Educación técnica para transformar tus oportunidades."
      />
      <Hero />
      {/* StatsBar permanece disponible hasta contar con cifras verificadas. */}
      <TrainingAreas />
      <FeatureGrid />
      <ProgramsCarousel />
      <BadgesBar />
      <CTASection />
    </>
  );
}
