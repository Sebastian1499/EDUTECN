import { Link } from 'react-router-dom';
import { languageImage } from '../data/idiomas';
import Icon from './Icon';

export default function LanguageFeature() {
  return (
    <section className="bg-gray-50 py-20 sm:py-24" aria-labelledby="idiomas-title">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-2 lg:gap-16">
        <div className="reveal">
          <span className="institution-eyebrow">Una nueva forma de conectar</span>
          <h2 id="idiomas-title" className="mt-4 text-4xl font-extrabold tracking-tight text-secondary sm:text-5xl">
            Centro de Idiomas
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-secondary/75">
            Aprende inglés desde niveles básicos hasta avanzados y fortalece tus oportunidades académicas y laborales.
          </p>
          <ul className="mt-7 grid gap-3 text-sm font-semibold text-secondary sm:grid-cols-2">
            <li className="flex items-center gap-3"><Icon name="globe" className="h-5 w-5 shrink-0 text-primary" /> Niveles de A1 a C1</li>
            <li className="flex items-center gap-3"><Icon name="biblioteca" className="h-5 w-5 shrink-0 text-primary" /> Habilidades comunicativas</li>
            <li className="flex items-center gap-3"><Icon name="oportunidades" className="h-5 w-5 shrink-0 text-primary" /> Desarrollo académico y laboral</li>
          </ul>
          <Link to="/centro-idiomas/cursos-ingles" className="institution-cta">
            Conoce nuestros cursos <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="overflow-hidden rounded-2xl shadow-xl">
          <img className="aspect-[16/10] w-full object-cover" src={languageImage} alt="Personas estudiando juntas" loading="lazy" />
        </div>
      </div>
    </section>
  );
}
