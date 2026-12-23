import { Link, useParams } from 'react-router-dom';
import PageBanner from '../components/PageBanner';
import Seo from '../components/Seo';
import Icon from '../components/Icon';
import ProgramVisual from '../components/ProgramVisual';
import ProgramCurriculumCarousel from '../components/ProgramCurriculumCarousel';
import NotFound from './NotFound';
import { programs } from '../data/siteData';
import { publications } from '../data/portal';
import './programas.css';
import './program-detail.css';

const card = 'rounded-2xl border border-gray-100 bg-white p-6 shadow-sm';

export function SectionIndex({ title, description, pages, base }) {
  return (
    <>
      <PageBanner title={title} description={description} />
      <section className="mx-auto grid max-w-6xl gap-5 px-6 py-16 sm:grid-cols-2 lg:grid-cols-3">
        {pages.map((page) => (
          <Link className={`${card} transition-all hover:-translate-y-1 hover:shadow-lg`} key={page.slug} to={page.to || `${base}/${page.slug}`}>
            <h2 className="text-lg font-semibold text-secondary">{page.title}</h2>
            <span className="mt-3 inline-block text-sm font-medium text-primary">Conocer más →</span>
          </Link>
        ))}
      </section>
    </>
  );
}

export function InformationPage({ pages }) {
  const { slug } = useParams();
  const page = pages.find((item) => item.slug === slug);
  if (!page) return <NotFound />;
  return (
    <>
      <PageBanner title={page.title} />
      <section className="mx-auto max-w-4xl px-6 py-16">
        <div className={card}>
          <h2 className="text-xl font-semibold text-secondary">{page.title}</h2>
          {page.text && <p className="mt-4 leading-relaxed text-secondary/80">{page.text}</p>}
          {!page.text && (
            <p className="mt-4 text-secondary/70">La información oficial de esta sección está pendiente de publicación. Para más detalles, contáctanos.</p>
          )}
          {page.externalUrl && (
            <a href={page.externalUrl} target="_blank" rel="noopener noreferrer" className="button-primary mt-6">
              Ir a {page.title}
            </a>
          )}
          <Link to="/contacto" className="mt-6 block font-semibold text-primary">Contactar a EDUTECN →</Link>
        </div>
      </section>
    </>
  );
}

export function InstitutionPage({ pages }) {
  const { slug } = useParams();
  const page = pages.find((item) => item.slug === slug);
  if (!page) return <NotFound />;

  return (
    <>
      <Seo title={page.title} description={`${page.title} de EDUTECN.`} />
      <section className="institution-overview-hero institution-detail-hero">
        <div className="institution-overview-hero-inner">
          <p className="institution-overview-hero-label">Nuestra institución</p>
          <h1>{page.title}</h1>
          <span className="institution-overview-accent" aria-hidden="true" />
          <Link to="/institucion" className="institution-detail-back">
            <span aria-hidden="true">←</span> Volver a Institución
          </Link>
        </div>
      </section>

      <div className="institution-detail-layout">
        <article className="institution-detail-content">
          <p className="institution-overview-kicker">EDUTECN</p>
          <h2>{page.title}</h2>
          {page.text ? (
            <p className="institution-detail-text">{page.text}</p>
          ) : (
            <p className="institution-detail-text">La información oficial de esta sección está pendiente de publicación. Para más detalles, contáctanos.</p>
          )}
          {page.externalUrl && (
            <a href={page.externalUrl} target="_blank" rel="noopener noreferrer" className="institution-overview-hero-link">
              Ir a {page.title}
            </a>
          )}
          <div className="institution-detail-contact">
            <p>¿Necesitas más información?</p>
            <Link to="/contacto">Contactar a EDUTECN <span aria-hidden="true">→</span></Link>
          </div>
        </article>

        <nav className="institution-detail-nav" aria-label="Secciones de Institución">
          <p className="institution-overview-kicker">Conoce EDUTECN</p>
          <h2>Explora la institución</h2>
          <ul>
            {pages.map((item) => (
              <li key={item.slug}>
                <Link to={`/institucion/${item.slug}`} aria-current={item.slug === slug ? 'page' : undefined}>
                  {item.title}<span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
}

export function ProgramPage() {
  const { slug } = useParams();
  const program = programs.find((item) => item.slug === slug);
  if (!program) return <NotFound />;
  const subjects = program.curriculum?.flatMap((semester) => semester.subjects) || [];
  const periods = program.curriculum?.map((semester) => semester.period).filter(Boolean) || [];
  const fields = [
    { title: 'Duración', text: program.duration, icon: 'calendario' },
    { title: 'Modalidad', text: program.modality, icon: 'globe' },
    { title: 'Horarios', text: program.schedule, icon: 'docentes' },
    { title: 'Jornadas', text: 'Pendientes de validación', icon: 'calendario' },
    { title: 'Horas de formación', text: 'Pendientes de validación', icon: 'biblioteca' },
    { title: 'Créditos totales', text: 'Pendientes de validación', icon: 'certificado' },
    { title: 'Plataforma', text: program.platform, icon: 'sistemas' },
    { title: 'Resolución', text: program.resolution, icon: 'certificado' },
    { title: 'Certificación', text: program.certificate, icon: 'certificado' },
  ].filter((field) => field.text);
  return (
    <article className="academic">
      <Seo title={program.title} description={program.description} />
      <header className="academic-hero">
        <div className="academic-hero__inner">
          <div className="academic-hero__copy">
            <Link to="/programas" className="academic-back">← Todos los programas</Link>
            <h1>{program.title}</h1>
            <p className="academic-hero__description">{program.description}</p>
            <div className="academic-hero__summary">
              <span><Icon name="calendario" />{program.duration}</span>
              <span><Icon name="globe" />{program.modality}</span>
            </div>
            <div className="academic-hero__actions">
              <Link to="/inscripciones" className="academic-button">Proceso de inscripción <Icon name="arrow-right" className="h-4 w-4" /></Link>
              <Link to="/contacto" className="academic-contact">Contactar <span aria-hidden="true">↗</span></Link>
            </div>
          </div>
          <div className="academic-hero__image">
            <ProgramVisual src={program.programPageImage} />
          </div>
        </div>
      </header>

      <section className="academic-facts" aria-label="Información académica">
        <div className="academic-facts__inner">
          <div className="academic-facts__visual"><ProgramVisual src={program.infoImage} /></div>
          <div className="academic-facts__content">
            <h2>Información académica</h2>
            <div className="academic-facts__list">
              {fields.map((field) => (
                <div className="academic-fact" key={field.title}>
                  <Icon name={field.icon} className="academic-fact__icon" />
                  <div><h3>{field.title}</h3><p>{field.text}</p></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="academic-intro">
        <div className="academic-wrap academic-intro__layout">
          <div className="academic-intro__visual">
            <ProgramVisual src={program.overviewImage} />
          </div>
          <div className="academic-intro__copy">
            <h2>Funcionalidades del programa</h2>
            <p>{program.description}</p>
            {subjects.length > 0 && (
              <>
                <h3>Qué aprenderás</h3>
                <ul className="academic-topics">
                  {subjects.slice(0, 4).map((subject) => (
                    <li key={subject.name}><Icon name="certificado" />{subject.name}</li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      </section>

      {program.objectives && (
        <section className="academic-purpose">
          <div className="academic-wrap academic-purpose__inner">
            <div className="academic-purpose__icon"><Icon name={program.icon} /></div>
            <div><h2>Objetivo general</h2><p>{program.objectives}</p></div>
          </div>
        </section>
      )}

      {program.specificObjectives?.length > 0 && (
        <section className="academic-objectives academic-wrap">
          <div className="academic-section-heading">
            <h2>Objetivos específicos</h2>
          </div>
          <ol className="academic-objectives__grid">
            {program.specificObjectives.map((objective, index) => (
              <li key={objective}>
                <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <p>{objective}</p>
              </li>
            ))}
          </ol>
        </section>
      )}

      {subjects.length > 0 && (
        <section className="academic-curriculum">
          <div className="academic-wrap">
            <div className="academic-curriculum__heading">
              <h2>Plan de estudios</h2>
              <p>Asignaturas y créditos registrados para el programa.</p>
            </div>
            <p className="academic-curriculum__notice">
              La distribución por semestre, las horas por asignatura y los créditos totales están pendientes de validación.
              {periods.length > 0 && ` Periodos indicados en la información actual, también pendientes de validación: ${periods.join(' y ')}.`}
            </p>
            <p className="academic-curriculum__order">Los grupos muestran únicamente el orden de presentación, no una distribución por semestre.</p>
            <ProgramCurriculumCarousel key={program.slug} subjects={subjects} />
            <p className="academic-curriculum__download-note">La descarga del plan estará disponible cuando la información académica esté validada.</p>
          </div>
        </section>
      )}

      {program.profile && (
        <section className="academic-profile">
          <div className="academic-wrap academic-profile__layout">
            <div className="academic-profile__visual"><ProgramVisual src={program.profileImage} /></div>
            <div className="academic-profile__copy">
              <h2>Perfil del egresado</h2>
              <p>{program.profile}</p>
              {program.competencies?.length > 0 && (
                <>
                  <h3>Competencias desarrolladas</h3>
                  <ul>
                    {program.competencies.map((competency) => (
                      <li key={competency}><Icon name="certificado" /> <span>{competency}</span></li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </div>
        </section>
      )}

      {program.occupations?.length > 0 && (
        <section className="academic-occupations academic-wrap">
          <div className="academic-section-heading">
            <h2>Campo laboral y ocupaciones relacionadas</h2>
            <p>Ocupaciones indicadas en la información del programa, pendientes de validación institucional.</p>
          </div>
          <ul>{program.occupations.map((occupation) => (
            <li key={occupation}><Icon name="practicas" /><span>{occupation}</span></li>
          ))}</ul>
          {program.slug === 'seguridad-ocupacional' && (
            <p className="academic-occupations__notice">Las denominaciones profesionales deben validarse y no implican habilitación para ejercer cargos que requieran una titulación distinta.</p>
          )}
        </section>
      )}

      <section className="academic-learning">
        <div className="academic-wrap academic-learning__inner">
          <div>
            <h2>Modalidad y metodología</h2>
            <p>La información detallada sobre la metodología de formación está pendiente de validación.</p>
          </div>
          <div className="academic-learning__details">
            {program.modality && <p><strong>Modalidad</strong>{program.modality}</p>}
            {program.schedule && <p><strong>Horarios</strong>{program.schedule}</p>}
            {program.platform && <p><strong>Plataforma</strong>{program.platform}</p>}
          </div>
        </div>
      </section>

      {(program.requirements || program.certificate) && (
        <section className="academic-requirements">
          <div className="academic-wrap academic-requirements__layout">
            <div><h2>Requisitos y certificación</h2></div>
            <div className="academic-requirements__details">
              {program.requirements && <p><Icon name="biblioteca" /><span><strong>Documentos</strong>{program.requirements}</span></p>}
              {program.certificate && <p><Icon name="certificado" /><span><strong>Certificado</strong>{program.certificate}</span></p>}
            </div>
          </div>
        </section>
      )}

      <section className="academic-cta">
        <div className="academic-wrap academic-cta__inner">
          <div><h2>Inscripciones</h2><p>{program.title}</p></div>
          <Link to="/inscripciones" className="academic-button">Inicia tu inscripción <Icon name="arrow-right" className="h-4 w-4" /></Link>
        </div>
      </section>
    </article>
  );
}

export function PublicationPage({ pages }) {
  const { slug } = useParams();
  const page = pages.find((item) => item.slug === slug);
  if (!page) return <NotFound />;
  const posts = publications.filter((post) => post.category === slug);
  return (
    <>
      <PageBanner title={page.title} description="Actualidad de la comunidad EDUTECN." />
      <section className="mx-auto max-w-4xl px-6 py-16">
        <div className={card}>
          {posts.length ? posts.map((post) => (
            <article key={post.id} className="mb-6">
              <h2 className="text-xl font-semibold text-secondary">{post.title}</h2>
              <p className="mt-2 text-sm text-secondary/70">{post.date}</p>
              <p className="mt-2">{post.excerpt}</p>
            </article>
          )) : <p>Por ahora no hay publicaciones oficiales disponibles en esta sección.</p>}
          <Link to="/noticias" className="mt-4 inline-block font-semibold text-primary">Ver toda la actualidad →</Link>
        </div>
      </section>
    </>
  );
}
