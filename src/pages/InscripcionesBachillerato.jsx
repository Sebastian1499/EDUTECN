import { Link } from 'react-router-dom';
import PageBanner from '../components/PageBanner';

export default function InscripcionesBachillerato() {
  return (
    <>
      <PageBanner title="Bachillerato para jóvenes y adultos" description="Una nueva oportunidad para completar tu formación y avanzar hacia tus metas." eyebrow="Tu futuro también puede continuar" />
      <section className="mx-auto flex max-w-4xl justify-center px-6 py-16 sm:py-20">
        <div className="portal-card portal-card--highlight w-full max-w-2xl p-8 text-center sm:p-12">
          <span className="value-mark mx-auto" aria-hidden="true">B</span>
          <h2 className="mt-5 font-serif text-3xl font-bold text-secondary">Estamos preparando tu inscripción</h2>
          <p className="mx-auto mt-3 max-w-lg text-secondary/70">Muy pronto encontrarás aquí el formulario. Mientras tanto, nuestro equipo puede orientarte sobre el programa.</p>
          <Link to="/contacto" className="button-primary mt-7">Contáctanos <span aria-hidden="true">→</span></Link>
        </div>
      </section>
    </>
  );
}
