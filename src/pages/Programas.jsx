import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import Icon from '../components/Icon';
import PetIllustration from '../components/PetIllustration';
import TrainingAreas from '../components/TrainingAreas';
import { programs } from '../data/siteData';

export default function Programas() {
  return (
    <>
      <Seo
        title="Programas"
        description="Conoce el catálogo de programas técnicos laborales de EDUTECN, orientados al mundo laboral."
      />

      <section className="page-hero">
        <div className="page-hero__inner">
          <div className="page-hero__copy">
            <p className="page-hero__eyebrow"><span aria-hidden="true" />Formación técnica</p>
            <h1>Nuestros programas</h1>
            <span className="page-hero__accent" aria-hidden="true" />
            <p className="page-hero__description">
              Programas técnicos laborales con enfoque práctico y orientados al mundo laboral.
            </p>
          </div>
        </div>
      </section>

      <section className="program-catalog" aria-labelledby="program-catalog-title">
        <div className="program-catalog-heading">
          <p className="page-kicker">Tu futuro comienza aquí</p>
          <h2 id="program-catalog-title">Explora nuestra oferta académica</h2>
        </div>
        <div className="program-catalog-grid">
          {programs.map((program) => (
            <article key={program.slug} className="program-catalog-card">
              <div className="program-catalog-image">
                {program.slug === 'cuidado-mascotas-clinica-veterinaria' ? (
                  <div className="program-image-placeholder" aria-hidden="true">
                    <PetIllustration className="h-16 w-16" />
                  </div>
                ) : (
                  <img src={program.image} alt="" loading="lazy" />
                )}
                <span>{program.category}</span>
              </div>
              <div className="program-catalog-card-content">
                <h3>{program.title}</h3>
                <p>{program.description}</p>
                <div className="program-catalog-meta">
                  {program.duration && <span>{program.duration}</span>}
                  {program.modality && <span>{program.modality}</span>}
                </div>
                <Link to={`/programas/${program.slug}`} aria-label={`Ver programa ${program.title}`}>
                  Ver programa <Icon name="arrow-right" className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="program-catalog-action">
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
