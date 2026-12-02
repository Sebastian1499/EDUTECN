import Seo from '../components/Seo';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import ProgramsCarousel from '../components/ProgramsCarousel';
import BadgesBar from '../components/BadgesBar';
import CTASection from '../components/CTASection';
import { publications } from '../data/portal';

export default function Home() {
  return (
    <>
      <Seo
        title="Inicio"
        description="EDUTECN: calidad educativa que enciende sueños e ilumina vidas. Educación técnica para transformar tus oportunidades."
      />
      <Hero />
      <section id="servicios" className="reveal mx-auto max-w-4xl px-6 py-16 text-center">
        <span className="text-xs font-semibold uppercase tracking-wide text-primary">Nuestra institución</span>
        <h2 className="mt-2 text-3xl font-bold text-secondary">Formación para construir tu futuro</h2>
        <p className="mt-4 text-secondary/70">Conoce nuestra propuesta de educación técnica y las oportunidades para tu desarrollo.</p>
        <Link to="/institucion" className="mt-6 inline-block font-semibold text-primary">Conoce EDUTECN →</Link>
      </section>
      <ProgramsCarousel />
      <BadgesBar />
      <section className="reveal mx-auto max-w-4xl px-6 py-16 text-center">
        <span className="text-xs font-semibold uppercase tracking-wide text-primary">Admisiones</span>
        <h2 className="mt-2 text-3xl font-bold text-secondary">Da el primer paso</h2>
        <p className="mt-4 text-secondary/70">Explora los programas, conoce el proceso de inscripción y contáctanos para recibir orientación.</p>
        <Link to="/inscripciones" className="mt-6 inline-block font-semibold text-primary">Conoce el proceso →</Link>
      </section>
      <section className="reveal bg-gray-50 px-6 py-16 text-center">
        <h2 className="text-3xl font-bold text-secondary">Noticias destacadas</h2>
        {publications.filter((post) => post.category === 'noticias').slice(0, 3).map((post) => (
          <article key={post.id} className="mx-auto mt-4 max-w-2xl">
            <h3 className="font-semibold text-secondary">{post.title}</h3>
            <p className="mt-2 text-secondary/70">{post.excerpt}</p>
          </article>
        ))}
        {!publications.some((post) => post.category === 'noticias') && <p className="mt-4 text-secondary/70">Aún no hay noticias oficiales publicadas.</p>}
        <Link to="/noticias" className="mt-6 inline-block font-semibold text-primary">Ver noticias y eventos →</Link>
      </section>
      <CTASection />
    </>
  );
}
