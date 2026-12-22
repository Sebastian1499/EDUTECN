import Seo from '../components/Seo';
import { Link } from 'react-router-dom';
import { institutionPages } from '../data/portal';

const values = [
  { title: 'Responsabilidad', description: 'Asumimos con compromiso las obligaciones personales, académicas y laborales.' },
  { title: 'Respeto', description: 'Reconocemos la dignidad, la diversidad y el trabajo de cada persona.' },
  { title: 'Honestidad', description: 'Actuamos con transparencia, integridad y coherencia en todas nuestras actividades.' },
  { title: 'Compromiso', description: 'Participamos con esfuerzo y disciplina en el logro de metas individuales y colectivas.' },
  { title: 'Solidaridad', description: 'Colaboramos y apoyamos el bienestar de los demás con empatía y trabajo en equipo.' },
];

export default function Institucion() {
  return (
    <>
      <Seo
        title="Institución"
        description="Conoce la historia, misión, visión y valores de EDUTECN."
      />

      <section className="institution-overview-hero">
        <div className="institution-overview-hero-inner">
          <p className="institution-overview-hero-label">Educación para el trabajo y el desarrollo humano</p>
          <h1>Nuestra Institución</h1>
          <span className="institution-overview-accent" aria-hidden="true" />
          <p className="institution-overview-hero-description">
            Educación técnica que enciende sueños e ilumina vidas, formando profesionales listos
            para el mundo laboral.
          </p>
          <Link to="/institucion/quienes-somos" className="institution-overview-hero-link">
            Conoce quiénes somos <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section className="institution-overview-section" aria-labelledby="institution-purpose">
        <div className="institution-overview-heading">
          <p className="institution-overview-kicker">Nuestro propósito</p>
          <h2 id="institution-purpose">Una formación con sentido</h2>
        </div>
        <div className="institution-overview-purpose-grid">
          <article className="institution-overview-purpose-card">
            <p className="institution-overview-card-label">Lo que nos mueve</p>
            <h3>Misión</h3>
            <p>
              Ofrecer programas de formación en educación para el trabajo y el desarrollo humano que fortalezcan las competencias laborales, técnicas y sociales de los estudiantes y les permitan integrarse de manera efectiva al sector productivo.
            </p>
            <Link to="/institucion/mision">Conocer nuestra misión <span aria-hidden="true">→</span></Link>
          </article>
          <article className="institution-overview-purpose-card">
            <p className="institution-overview-card-label">Hacia dónde vamos</p>
            <h3>Visión</h3>
            <p>
              Para el año 2030 ser una institución reconocida en Bogotá y especialmente en la localidad de Kennedy por la calidad de sus procesos formativos, su pertinencia con el sector productivo y su compromiso con la formación de talento humano competente, ético y emprendedor.
            </p>
            <Link to="/institucion/vision">Conocer nuestra visión <span aria-hidden="true">→</span></Link>
          </article>
        </div>
      </section>

      <section className="institution-overview-section institution-overview-explore" aria-labelledby="institution-explore">
        <div className="institution-overview-heading">
          <p className="institution-overview-kicker">Descubre EDUTECN</p>
          <h2 id="institution-explore">Conoce nuestra institución</h2>
        </div>
        <div className="institution-overview-links">
          {institutionPages.map((page) => (
            <Link key={page.slug} to={`/institucion/${page.slug}`} className="institution-overview-link-card">
              <span className="institution-overview-link-label">Institución</span>
              <span className="institution-overview-link-title">{page.title}</span>
              <span className="institution-overview-link-arrow" aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="institution-overview-values" aria-labelledby="institution-values">
        <div className="institution-overview-section">
          <div className="institution-overview-heading">
            <p className="institution-overview-kicker">Lo que nos guía</p>
            <h2 id="institution-values">Nuestros valores</h2>
          </div>
          <div className="institution-overview-values-grid">
            {values.map((value, index) => (
              <article key={value.title} className="institution-overview-value">
                <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
