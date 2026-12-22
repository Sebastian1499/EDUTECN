import { Link, useParams } from 'react-router-dom';
import PageBanner from '../components/PageBanner';
import Seo from '../components/Seo';
import PetIllustration from '../components/PetIllustration';
import NotFound from './NotFound';
import { programs } from '../data/siteData';
import { publications } from '../data/portal';

const card = 'rounded-2xl border border-gray-100 bg-white p-6 shadow-sm';
const programCard = 'program-detail-card p-6 sm:p-8';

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
  const fields = [
    { title: 'Duración', text: program.duration },
    { title: 'Modalidad', text: program.modality },
    { title: 'Horarios', text: program.schedule },
    { title: 'Plataforma', text: program.platform },
    { title: 'Resolución', text: program.resolution },
  ].filter((field) => field.text);
  return (
    <>
      <PageBanner title={program.title} description={program.description} variant="program" eyebrow={program.category} />
      <section className="program-page-content mx-auto max-w-6xl px-6 py-16">
        <div className="program-detail-intro grid items-center gap-8 md:grid-cols-2">
          {program.slug === 'cuidado-mascotas-clinica-veterinaria' ? (
            <div className="program-detail-image program-image-placeholder aspect-video w-full rounded-2xl" aria-hidden="true">
              <PetIllustration className="h-20 w-20" />
            </div>
          ) : (
            <img
              src={program.image}
              alt={`${program.title} - formación técnica`}
              className="program-detail-image aspect-video w-full rounded-2xl object-cover"
              onError={(event) => {
                event.currentTarget.onerror = null;
                event.currentTarget.src = program.homeImage;
              }}
            />
          )}
          <div>
            <p className="page-kicker">Tu formación</p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-secondary">Descripción general</h2>
            <p className="mt-4 text-secondary/80">{program.description}</p>
            {program.objectives && (
              <>
                <h3 className="program-detail-objective-heading">Objetivo general</h3>
                <p className="mt-3 text-sm leading-relaxed text-secondary/70">{program.objectives}</p>
              </>
            )}
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/inscripciones" className="button-primary">Proceso de inscripción</Link>
              <Link to="/contacto" className="button-outline">Contactar</Link>
            </div>
          </div>
        </div>
        <div className="program-meta-grid mt-10">
          {fields.map((field) => <div key={field.title} className="program-meta-card"><h2>{field.title}</h2><p>{field.text}</p></div>)}
        </div>
        {program.specificObjectives?.length > 0 && (
          <div className={`${programCard} program-detail-panel mt-10`}>
            <p className="page-kicker">Lo que vas a lograr</p>
            <h2 className="mt-2 font-serif text-2xl font-bold text-secondary">Objetivos específicos</h2>
            <ul className="program-detail-list mt-3 text-sm leading-relaxed text-secondary/70">
              {program.specificObjectives.map((objective) => <li key={objective}>{objective}</li>)}
            </ul>
          </div>
        )}
        {program.curriculum && (
          <div className="program-curriculum-section mt-10">
            <div className="program-curriculum-heading">
              <p className="page-kicker">Tu ruta de aprendizaje</p>
              <h2>Plan de estudios</h2>
            </div>
            <div className="program-curriculum-grid">
              {program.curriculum.map((semester) => (
                <div key={semester.title} className={`${programCard} curriculum-card`}>
                  <h3 className="font-serif text-2xl font-bold text-secondary">{semester.title}</h3>
                  {semester.period && <p className="mt-1 text-sm font-semibold text-primary">{semester.period}</p>}
                  <div className="mt-4 overflow-x-auto" role="region" tabIndex={0} aria-label={`Asignaturas de ${semester.title}`}>
                    <table className="curriculum-table w-full min-w-[22rem] text-left text-sm">
                      <caption className="sr-only">{semester.title} — {program.title}</caption>
                      <thead>
                        <tr>
                          <th scope="col" className="px-2 py-2 font-semibold">Asignatura</th>
                          <th scope="col" className="w-24 px-2 py-2 text-right font-semibold">Créditos</th>
                        </tr>
                      </thead>
                      <tbody>
                        {semester.subjects.map((subject) => (
                          <tr key={subject.name}>
                            <td className="px-2 py-2">{subject.name}</td>
                            <td className="px-2 py-2 text-right">{subject.credits}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        {program.profile && (
          <div className={`${programCard} program-detail-panel mt-5`}>
            <p className="page-kicker">Proyección profesional</p>
            <h2 className="mt-2 font-serif text-2xl font-bold text-secondary">Perfil del egresado</h2>
            <p className="mt-2 text-sm leading-relaxed text-secondary/70">{program.profile}</p>
          </div>
        )}
        {program.competencies?.length && (
          <div className={`${programCard} program-detail-panel mt-5`}>
            <p className="page-kicker">Tu perfil</p>
            <h2 className="mt-2 font-serif text-2xl font-bold text-secondary">Competencias desarrolladas</h2>
            <ul className="program-detail-list mt-3 text-sm text-secondary/70">
              {program.competencies.map((competency) => <li key={competency}>{competency}</li>)}
            </ul>
          </div>
        )}
        {(program.requirements || program.certificate) && (
          <div className={`${programCard} program-detail-panel mt-5`}>
            <p className="page-kicker">Antes de comenzar</p>
            <h2 className="mt-2 font-serif text-2xl font-bold text-secondary">Requisitos y certificación</h2>
            {program.requirements && <p className="mt-2 text-sm text-secondary/70"><strong>Documentos:</strong> {program.requirements}</p>}
            {program.certificate && <p className="mt-2 text-sm text-secondary/70"><strong>Certificado:</strong> {program.certificate}</p>}
          </div>
        )}
        {program.occupations?.length && (
          <div className={`${programCard} program-detail-panel mt-5`}>
            <p className="page-kicker">Oportunidades</p>
            <h2 className="mt-2 font-serif text-2xl font-bold text-secondary">Campo laboral y ocupaciones relacionadas</h2>
            <ul className="program-detail-list program-detail-occupations mt-3 text-sm text-secondary/70">
              {program.occupations.map((occupation) => <li key={occupation}>{occupation}</li>)}
            </ul>
          </div>
        )}
      </section>
    </>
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
