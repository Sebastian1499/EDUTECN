import { Link, useParams } from 'react-router-dom';
import PageBanner from '../components/PageBanner';
import { englishLevels } from '../data/idiomas';
import NotFound from './NotFound';

const card = 'rounded-2xl border border-gray-100 bg-white p-6 shadow-sm';
const pending = 'Información oficial pendiente de confirmación por EDUTECN.';

export function EnglishCourses() {
  return (
    <>
      <PageBanner title="Cursos de Inglés" description="Explora los niveles de inglés del Centro de Idiomas." />
      <section className="mx-auto max-w-6xl px-6 py-16">
        <p className="text-secondary/70">
          Conoce una base orientativa de los niveles A1 a C1. La oferta y las condiciones están pendientes de confirmación institucional.
        </p>
        <div className="program-grid">
          {englishLevels.map((level) => (
            <article key={level.slug} className="program-card">
              <div className="program-card-image">
                <img src={level.image} alt="" loading="lazy" />
                <span className="program-category">Cursos de inglés</span>
              </div>
              <div className="program-card-content">
                <h2 className="font-serif text-2xl font-bold text-secondary">Nivel {level.name}</h2>
                <p>{level.description}</p>
                <Link to={`/centro-idiomas/cursos-ingles/${level.slug}`}>
                  Conoce el nivel {level.name} <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

export function EnglishLevel() {
  const { level: slug } = useParams();
  const level = englishLevels.find((item) => item.slug === slug);
  if (!level) return <NotFound />;

  const fields = [
    { title: 'Competencias desarrolladas', text: level.skills },
    { title: 'Habilidades comunicativas', text: 'Comprensión y expresión oral y escrita; contenidos específicos pendientes de confirmación.' },
    { title: 'Intensidad horaria', text: pending },
    { title: 'Modalidad', text: pending },
    { title: 'Duración', text: pending },
    { title: 'Público objetivo', text: pending },
  ];

  return (
    <>
      <PageBanner title={`Inglés · Nivel ${level.name}`} description={level.description} />
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid items-center gap-8 md:grid-cols-2">
          <img className="aspect-video w-full rounded-2xl object-cover" src={level.image} alt="" />
          <div>
            <h2 className="text-2xl font-bold text-secondary">Descripción del nivel</h2>
            <p className="mt-4 text-secondary/80">{level.description} {level.skills}</p>
            <p className="mt-3 text-sm text-secondary/70">Descripción orientativa; el contenido y la oferta están pendientes de validación institucional.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/inscripciones" className="button-primary">Proceso de inscripción</Link>
              <Link to="/contacto" className="button-outline">Contactar</Link>
            </div>
          </div>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {fields.map((field) => (
            <div key={field.title} className={card}>
              <h2 className="font-semibold text-secondary">{field.title}</h2>
              <p className="mt-2 text-sm text-secondary/70">{field.text}</p>
            </div>
          ))}
        </div>
        <div className={`${card} mt-5`}>
          <h2 className="font-semibold text-secondary">Proceso de inscripción</h2>
          <p className="mt-2 text-sm text-secondary/70">Consulta el proceso general de inscripción y confirma con EDUTECN las condiciones para este nivel.</p>
        </div>
      </section>
    </>
  );
}

export function Toefl() {
  const sections = [
    { title: '¿Qué es TOEFL?', text: 'TOEFL es una familia de exámenes de inglés desarrollados por ETS para evaluar habilidades de comunicación en el idioma.' },
    { title: 'Beneficios de certificarse', text: 'Un resultado TOEFL puede servir como evidencia de dominio del inglés en procesos académicos o profesionales, según los requisitos de cada entidad.' },
    { title: 'Preparación para el examen', text: 'La información sobre preparación, contenidos y disponibilidad en EDUTECN está pendiente de confirmación.' },
    { title: 'Información general', text: 'Consulta con EDUTECN la disponibilidad, fechas, costos y condiciones. La oferta de preparación o aplicación del examen aún no está confirmada.' },
  ];
  const questions = [
    { question: '¿Qué examen TOEFL necesito?', answer: 'Depende de los requisitos de la institución o del proceso al que deseas aplicar.' },
    { question: '¿Cuándo y dónde puedo presentarlo?', answer: 'Las fechas y los lugares deben consultarse en los canales oficiales de ETS. La participación de EDUTECN está pendiente de confirmación.' },
  ];

  return (
    <>
      <PageBanner title="Certificaciones TOEFL" description="Información general sobre TOEFL y la preparación para el examen." />
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-5 md:grid-cols-2">
          {sections.map((section) => (
            <section key={section.title} className={card}>
              <h2 className="text-xl font-semibold text-secondary">{section.title}</h2>
              <p className="mt-3 leading-relaxed text-secondary/70">{section.text}</p>
            </section>
          ))}
        </div>
        <section className={`${card} mt-5`}>
          <h2 className="text-xl font-semibold text-secondary">Preguntas frecuentes</h2>
          <div className="mt-5 space-y-5">
            {questions.map((item) => (
              <div key={item.question}>
                <h3 className="font-semibold text-secondary">{item.question}</h3>
                <p className="mt-1 text-sm text-secondary/70">{item.answer}</p>
              </div>
            ))}
          </div>
        </section>
        <section className={`${card} mt-5`}>
          <h2 className="text-xl font-semibold text-secondary">Contacto</h2>
          <p className="mt-3 text-secondary/70">Comunícate con EDUTECN para consultar la información disponible.</p>
          <Link to="/contacto" className="button-primary mt-5">Contactar</Link>
        </section>
      </section>
    </>
  );
}
