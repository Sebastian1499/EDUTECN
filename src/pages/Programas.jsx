import { useState } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import Icon from '../components/Icon';
import ProgramVisual from '../components/ProgramVisual';
import TrainingAreas from '../components/TrainingAreas';
import { programs } from '../data/siteData';
import './programas.css';

const normalize = (value) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

export default function Programas() {
  const [search, setSearch] = useState('');
  const query = normalize(search.trim());
  const results = programs.filter((program) => normalize(`${program.title} ${program.category} ${program.description}`).includes(query));

  return (
    <>
      <Seo
        title="Programas"
        description="Conoce el catálogo de programas técnicos laborales de EDUTECN, orientados al mundo laboral."
      />

      <section className="catalog-redesign" aria-labelledby="program-catalog-title">
        <div className="catalog-redesign__inner">
          <div className="catalog-redesign__heading">
            <div>
              <h1 id="program-catalog-title">Nuestros programas</h1>
            </div>
            <div className="catalog-search">
              <label htmlFor="program-search">Encuentra tu programa</label>
              <div className="catalog-search__field">
                <Icon name="search" className="h-5 w-5" />
                <input id="program-search" type="search" placeholder="Buscar por nombre o área" value={search} onChange={(event) => setSearch(event.target.value)} />
              </div>
            </div>
          </div>
          <div className="catalog-redesign__bar">
            <h2>Explora nuestra oferta académica</h2>
            <p aria-live="polite">{results.length} {results.length === 1 ? 'programa' : 'programas'}</p>
          </div>
          {results.length ? (
            <div className="catalog-redesign__grid">
              {results.map((program) => (
                <article key={program.slug} className="catalog-program">
                  <div className="catalog-program__visual">
                    <ProgramVisual src={program.catalogImage} />
                    <span className="catalog-program__category">{program.category}</span>
                  </div>
                  <div className="catalog-program__body">
                    <div className="catalog-program__meta">{[program.duration, program.modality].filter(Boolean).join(' · ')}</div>
                    <h3>{program.title}</h3>
                    <Link to={`/programas/${program.slug}`} aria-label={`Ver programa ${program.title}`}>
                      Ver programa <Icon name="arrow-right" className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="catalog-redesign__empty" role="status">No encontramos programas para «{search}». Intenta con otra búsqueda.</p>
          )}
          <div className="catalog-redesign__action">
            <Link to="/inscripciones">Inicia tu inscripción <Icon name="arrow-right" className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>
      <TrainingAreas />
    </>
  );
}
