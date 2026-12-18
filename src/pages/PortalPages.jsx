import { Link, useParams } from 'react-router-dom';
import PageBanner from '../components/PageBanner';
import NotFound from './NotFound';
import { programs } from '../data/siteData';
import { publications } from '../data/portal';

const card = 'portal-card p-6 sm:p-8';

export function SectionIndex({ title, description, pages, base }) {
  return (
    <>
      <PageBanner title={title} description={description} eyebrow="Explora EDUTECN" />
      <section className="page-section mx-auto grid max-w-6xl gap-5 px-6 py-16 sm:grid-cols-2 lg:grid-cols-3">
        {pages.map((page, index) => (
          <Link className={`${card} portal-card--interactive flex min-h-44 flex-col justify-between`} key={page.slug} to={page.to || `${base}/${page.slug}`}>
            <span className="portal-card-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            <h2 className="mt-8 font-serif text-2xl font-bold text-secondary">{page.title}</h2>
            <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">Conocer más <span className="portal-card-arrow" aria-hidden="true">→</span></span>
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
      <PageBanner title={page.title} eyebrow="Conoce más de EDUTECN" />
      <section className="mx-auto max-w-4xl px-6 py-16">
        <div className={`${card} portal-card--statement`}>
          <p className="page-kicker">Información institucional</p>
          {page.text && <p className="mt-4 text-lg leading-relaxed text-secondary/80">{page.text}</p>}
          {!page.text && (
            <div className="pending-information mt-5">
              <span className="pending-information__mark" aria-hidden="true">i</span>
              <div>
                <h2 className="font-semibold text-secondary">Información en preparación</h2>
                <p className="mt-1 text-sm leading-relaxed text-secondary/70">La información oficial de esta sección está pendiente de publicación. Para más detalles, contáctanos.</p>
              </div>
            </div>
          )}
          {page.externalUrl && (
            <a href={page.externalUrl} target="_blank" rel="noopener noreferrer" className="button-primary mt-6">
              Ir a {page.title}
            </a>
          )}
          <Link to="/contacto" className="button-primary mt-7">Contactar a EDUTECN <span aria-hidden="true">→</span></Link>
        </div>
      </section>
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
      <PageBanner title={program.title} description={program.description} eyebrow={`Programa técnico · ${program.category}`} />
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="program-detail-intro grid items-center gap-8 md:grid-cols-2">
          <img
            src={program.image}
            alt={`${program.title} - formación técnica`}
            className="program-detail-image aspect-video w-full rounded-2xl object-cover"
            onError={(event) => {
              event.currentTarget.onerror = null;
              event.currentTarget.src = program.homeImage;
            }}
          />
          <div>
            <p className="page-kicker">Tu formación</p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-secondary">Descripción general</h2>
            <p className="mt-4 text-secondary/80">{program.description}</p>
            {program.objectives && <p className="mt-3 text-sm leading-relaxed text-secondary/70">{program.objectives}</p>}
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
          <div className={`${card} portal-card--statement mt-10`}>
            <p className="page-kicker">Lo que vas a lograr</p>
            <h2 className="mt-2 font-serif text-2xl font-bold text-secondary">Objetivos específicos</h2>
            <ul className="mt-3 space-y-3 text-sm leading-relaxed text-secondary/70">
              {program.specificObjectives.map((objective) => <li key={objective} className="list-disc pl-4">{objective}</li>)}
            </ul>
          </div>
        )}
        {program.curriculum && (
          <div className="program-curriculum-grid mt-10">
            {program.curriculum.map((semester) => (
              <div key={semester.title} className={`${card} curriculum-card`}>
                <span className="page-kicker">Plan de estudios</span>
                <h2 className="mt-2 font-serif text-2xl font-bold text-secondary">{semester.title}</h2>
                {semester.period && <p className="mt-1 text-sm font-medium text-primary">{semester.period}</p>}
                <div className="mt-4 overflow-x-auto">
                  <table className="curriculum-table w-full min-w-[22rem] text-left text-sm">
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
        )}
        {program.profile && (
          <div className={`${card} program-info-panel mt-5`}>
            <p className="page-kicker">Proyección profesional</p>
            <h2 className="mt-2 font-serif text-2xl font-bold text-secondary">Perfil del egresado</h2>
            <p className="mt-2 text-sm leading-relaxed text-secondary/70">{program.profile}</p>
          </div>
        )}
        {program.competencies?.length && (
          <div className={`${card} program-info-panel mt-5`}>
            <p className="page-kicker">Tu perfil</p>
            <h2 className="mt-2 font-serif text-2xl font-bold text-secondary">Competencias desarrolladas</h2>
            <ul className="mt-3 space-y-2 text-sm text-secondary/70">
              {program.competencies.map((competency) => <li key={competency} className="list-disc pl-4">{competency}</li>)}
            </ul>
          </div>
        )}
        {(program.requirements || program.certificate) && (
          <div className={`${card} program-info-panel mt-5`}>
            <p className="page-kicker">Antes de comenzar</p>
            <h2 className="mt-2 font-serif text-2xl font-bold text-secondary">Requisitos y certificación</h2>
            {program.requirements && <p className="mt-2 text-sm text-secondary/70"><strong>Documentos:</strong> {program.requirements}</p>}
            {program.certificate && <p className="mt-2 text-sm text-secondary/70"><strong>Certificado:</strong> {program.certificate}</p>}
          </div>
        )}
        {program.occupations?.length && (
          <div className={`${card} program-info-panel mt-5`}>
            <p className="page-kicker">Oportunidades</p>
            <h2 className="mt-2 font-serif text-2xl font-bold text-secondary">Campo laboral y ocupaciones relacionadas</h2>
            <ul className="mt-3 grid gap-2 text-sm text-secondary/70 sm:grid-cols-2">
              {program.occupations.map((occupation) => <li key={occupation} className="list-disc pl-4">{occupation}</li>)}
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
      <PageBanner title={page.title} description="Actualidad de la comunidad EDUTECN." eyebrow="Noticias y comunidad" />
      <section className="mx-auto max-w-4xl px-6 py-16">
        <div className={`${card} portal-card--statement`}>
          {posts.length ? posts.map((post) => (
            <article key={post.id} className="publication-item">
              <p className="page-kicker">{post.date}</p>
              <h2 className="mt-2 font-serif text-2xl font-bold text-secondary">{post.title}</h2>
              <p className="mt-3 leading-relaxed text-secondary/75">{post.excerpt}</p>
            </article>
          )) : <p>Por ahora no hay publicaciones oficiales disponibles en esta sección.</p>}
          <Link to="/noticias" className="mt-4 inline-block font-semibold text-primary">Ver toda la actualidad →</Link>
        </div>
      </section>
    </>
  );
}
