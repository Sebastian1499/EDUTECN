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

      <section className="bg-gradient-to-br from-secondary via-primary to-teal py-16 text-center text-white">
        <div className="mx-auto max-w-3xl px-6">
          <h1 className="text-3xl font-bold sm:text-4xl">Nuestra Institución</h1>
          <p className="mt-4 text-white/85">
            Educación técnica que enciende sueños e ilumina vidas, formando profesionales listos
            para el mundo laboral.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-2">
        <div className="rounded-2xl border border-gray-100 p-8 shadow-sm">
          <h2 className="text-xl font-semibold text-secondary">Misión</h2>
          <p className="mt-3 text-sm text-secondary/70">
            Ofrecer programas de formación en educación para el trabajo y el desarrollo humano que fortalezcan las competencias laborales, técnicas y sociales de los estudiantes y les permitan integrarse de manera efectiva al sector productivo.
          </p>
        </div>
        <div className="rounded-2xl border border-gray-100 p-8 shadow-sm">
          <h2 className="text-xl font-semibold text-secondary">Visión</h2>
          <p className="mt-3 text-sm text-secondary/70">
            Para el año 2030 ser una institución reconocida en Bogotá y especialmente en la localidad de Kennedy por la calidad de sus procesos formativos, su pertinencia con el sector productivo y su compromiso con la formación de talento humano competente, ético y emprendedor.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16">
        <h2 className="text-2xl font-bold text-secondary">Conoce nuestra institución</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {institutionPages.map((page) => (
            <Link key={page.slug} to={`/institucion/${page.slug}`} className="rounded-2xl border border-gray-100 p-6 font-semibold text-secondary shadow-sm hover:text-primary">
              {page.title} →
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-center text-2xl font-bold text-secondary sm:text-3xl">
            Nuestros valores
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {values.map((value) => (
              <div key={value.title} className="rounded-2xl bg-white p-6 text-center shadow-sm">
                <h3 className="font-semibold text-secondary">{value.title}</h3>
                <p className="mt-2 text-sm text-secondary/70">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
