import { Link } from 'react-router-dom';
import { institutionPages } from '../data/portal';
import PageBanner from '../components/PageBanner';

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
      <PageBanner title="Nuestra Institución" description="Educación técnica que enciende sueños e ilumina vidas, formando profesionales listos para el mundo laboral." eyebrow="Quiénes somos" />

      <section className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-2">
        <div className="portal-card portal-card--statement p-8 sm:p-10">
          <p className="page-kicker">Nuestro propósito</p>
          <h2 className="mt-3 font-serif text-3xl font-bold text-secondary">Misión</h2>
          <p className="mt-3 text-sm text-secondary/70">
            Ofrecer programas de formación en educación para el trabajo y el desarrollo humano que fortalezcan las competencias laborales, técnicas y sociales de los estudiantes y les permitan integrarse de manera efectiva al sector productivo.
          </p>
        </div>
        <div className="portal-card portal-card--statement p-8 sm:p-10">
          <p className="page-kicker">Hacia dónde vamos</p>
          <h2 className="mt-3 font-serif text-3xl font-bold text-secondary">Visión</h2>
          <p className="mt-3 text-sm text-secondary/70">
            Para el año 2030 ser una institución reconocida en Bogotá y especialmente en la localidad de Kennedy por la calidad de sus procesos formativos, su pertinencia con el sector productivo y su compromiso con la formación de talento humano competente, ético y emprendedor.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16">
        <p className="page-kicker">Explora EDUTECN</p>
        <h2 className="mt-2 font-serif text-3xl font-bold text-secondary">Conoce nuestra institución</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {institutionPages.map((page) => (
            <Link key={page.slug} to={`/institucion/${page.slug}`} className="portal-card portal-card--interactive flex items-center justify-between p-6 font-semibold text-secondary">
              <span>{page.title}</span><span className="portal-card-arrow" aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-6xl px-6">
          <p className="page-kicker text-center">Lo que nos guía</p>
          <h2 className="mt-2 text-center font-serif text-3xl font-bold text-secondary sm:text-4xl">
            Nuestros valores
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {values.map((value) => (
              <div key={value.title} className="portal-card p-6 text-center">
                <span className="value-mark" aria-hidden="true">{value.title.slice(0, 1)}</span>
                <h3 className="mt-4 font-semibold text-secondary">{value.title}</h3>
                <p className="mt-2 text-sm text-secondary/70">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
