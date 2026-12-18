import { Link, useParams } from 'react-router-dom';
import PageBanner from '../components/PageBanner';
import NotFound from './NotFound';
import { programs } from '../data/siteData';
import { publications } from '../data/portal';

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
      <PageBanner title={program.title} description={program.description} />
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid items-center gap-8 md:grid-cols-2">
          <img
            src={program.image}
            alt={`${program.title} - formación técnica`}
            className="aspect-video w-full rounded-2xl object-cover"
            onError={(event) => {
              event.currentTarget.onerror = null;
              event.currentTarget.src = program.homeImage;
            }}
          />
          <div>
            <h2 className="text-2xl font-bold text-secondary">Descripción general</h2>
            <p className="mt-4 text-secondary/80">{program.description}</p>
            {program.objectives && <p className="mt-3 text-sm leading-relaxed text-secondary/70">{program.objectives}</p>}
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/inscripciones" className="button-primary">Proceso de inscripción</Link>
              <Link to="/contacto" className="button-outline">Contactar</Link>
            </div>
          </div>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {fields.map((field) => <div key={field.title} className={card}><h2 className="font-semibold text-secondary">{field.title}</h2><p className="mt-2 text-sm text-secondary/70">{field.text}</p></div>)}
        </div>
        {program.specificObjectives?.length > 0 && (
          <div className={`${card} mt-10`}>
            <h2 className="font-semibold text-secondary">Objetivos específicos</h2>
            <ul className="mt-3 space-y-3 text-sm leading-relaxed text-secondary/70">
              {program.specificObjectives.map((objective) => <li key={objective} className="list-disc pl-4">{objective}</li>)}
            </ul>
          </div>
        )}
        {program.curriculum && (
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {program.curriculum.map((semester) => (
              <div key={semester.title} className={card}>
                <h2 className="font-semibold text-secondary">{semester.title}</h2>
                {semester.period && <p className="mt-1 text-sm text-secondary/70">{semester.period}</p>}
                <div className="-mx-2 mt-3 overflow-x-auto sm:mx-0">
                  <table className="w-full min-w-[22rem] text-left text-sm">
                    <thead className="border-b border-gray-200 text-secondary">
                      <tr>
                        <th scope="col" className="px-2 py-2 font-semibold">Asignatura</th>
                        <th scope="col" className="w-24 px-2 py-2 text-right font-semibold">Créditos</th>
                      </tr>
                    </thead>
                    <tbody className="text-secondary/70">
                      {semester.subjects.map((subject) => (
                        <tr key={subject.name} className="border-b border-gray-100 last:border-0">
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
          <div className={`${card} mt-5`}>
            <h2 className="font-semibold text-secondary">Perfil del egresado</h2>
            <p className="mt-2 text-sm leading-relaxed text-secondary/70">{program.profile}</p>
          </div>
        )}
        {program.competencies?.length && (
          <div className={`${card} mt-5`}>
            <h2 className="font-semibold text-secondary">Competencias desarrolladas</h2>
            <ul className="mt-3 space-y-2 text-sm text-secondary/70">
              {program.competencies.map((competency) => <li key={competency} className="list-disc pl-4">{competency}</li>)}
            </ul>
          </div>
        )}
        {(program.requirements || program.certificate) && (
          <div className={`${card} mt-5`}>
            <h2 className="font-semibold text-secondary">Requisitos y certificación</h2>
            {program.requirements && <p className="mt-2 text-sm text-secondary/70"><strong>Documentos:</strong> {program.requirements}</p>}
            {program.certificate && <p className="mt-2 text-sm text-secondary/70"><strong>Certificado:</strong> {program.certificate}</p>}
          </div>
        )}
        {program.occupations?.length && (
          <div className={`${card} mt-5`}>
            <h2 className="font-semibold text-secondary">Campo laboral y ocupaciones relacionadas</h2>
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
