import { Link } from 'react-router-dom';
import Seo from '../components/Seo';

export default function InscripcionesBachillerato() {
  return (
    <>
      <Seo title="Inscripciones Bachillerato" />
      <section className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-6 text-center">
        <p className="text-sm font-bold uppercase tracking-widest text-primary">Bachillerato para jóvenes y adultos</p>
        <h1 className="mt-4 text-3xl font-bold text-secondary">Inscripciones Bachillerato</h1>
        <p className="mt-2 text-secondary/70">Muy pronto encontrarás aquí el formulario de inscripción.</p>
        <Link
          to="/contacto"
          className="mt-6 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary-dark"
        >
          Contáctanos
        </Link>
      </section>
    </>
  );
}
