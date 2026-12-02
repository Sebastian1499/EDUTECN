import { Link } from 'react-router-dom';
import { programs } from '../data/siteData';
import Icon from './Icon';

const featuredSlugs = ['auxiliar-enfermeria', 'electricidad-industrial', 'sistemas'];
const romanNumerals = ['I', 'II', 'III'];

export default function ProgramsCarousel() {
  const featuredPrograms = featuredSlugs.map((slug) => programs.find((program) => program.slug === slug))
    .filter(Boolean);

  return (
    <section id="portafolio" className="programs-home">
      <div className="mx-auto max-w-7xl px-6">
        <div className="programs-heading reveal flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="programs-eyebrow">
              Programas técnicos
            </span>
            <h2 className="programs-title mt-2">
              <span>Elige el camino</span>
              <span>que quieres</span>
            </h2>
            <p className="mt-3 max-w-xl">
              Nuestros programas técnicos laborales te brindan las herramientas para crecer
              personal y profesionalmente.
            </p>
          </div>
          <span className="programs-count">03 programas destacados</span>
        </div>

        <div className="program-grid">
          {featuredPrograms.map((program, index) => (
            <article
              key={program.title}
              className="program-card"
            >
              <div className="program-card-image">
                <img
                  src={program.programsHomeImage || program.homeImage}
                  alt=""
                  loading="lazy"
                />
                <span className="program-category">{program.category}</span>
                <span className="program-number" aria-label={`Programa ${romanNumerals[index]}`}>{romanNumerals[index]}</span>
              </div>
              <div className="program-card-content">
                <h3>{program.title}</h3>
                <p>{program.description}</p>
                <Link to={`/programas/${program.slug}`}>Conoce el programa <span aria-hidden="true">→</span></Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/programas"
            className="programs-all-link"
          >
            Ver todos los programas
            <Icon name="arrow-right" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
