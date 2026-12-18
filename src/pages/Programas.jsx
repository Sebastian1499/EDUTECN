import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import PageBanner from '../components/PageBanner';
import TrainingAreas from '../components/TrainingAreas';
import { programs } from '../data/siteData';

export default function Programas() {
  return (
    <>
      <PageBanner title="Nuestros programas" description="Programas técnicos laborales con enfoque práctico y orientados al mundo laboral." eyebrow="Aprende haciendo" />

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="page-section-heading">
          <p className="page-kicker">Encuentra tu camino</p>
          <h2 className="mt-2 font-serif text-3xl font-bold text-secondary sm:text-4xl">Formación para avanzar</h2>
          <p className="mt-3 max-w-2xl text-secondary/70">Explora nuestra oferta y elige el programa que conecta con tus metas.</p>
        </div>
        <div className="page-program-grid mt-9">
          {programs.map((program) => (
            <article key={program.title} className="page-program-card">
              <Link to={`/programas/${program.slug}`} className="page-program-card__image" aria-label={`Conocer ${program.title}`}>
                <img src={program.image} alt="" loading="lazy" />
                <span className="page-program-card__tag">{program.category}</span>
              </Link>
              <div className="page-program-card__body">
                <span className={`page-program-card__icon ${program.color}`}>
                  <Icon name={program.icon} className="h-5 w-5" />
                </span>
                <h3>{program.title}</h3>
                <p>{program.description}</p>
                <div className="page-program-card__footer">
                  <span>{program.duration}</span>
                  <Link to={`/programas/${program.slug}`}>Conocer más <span aria-hidden="true">→</span></Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link to="/inscripciones" className="button-primary">
            Inicia tu inscripción
            <Icon name="arrow-right" className="h-4 w-4" />
          </Link>
        </div>
      </section>
      <TrainingAreas />
    </>
  );
}
