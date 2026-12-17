import { Link, useParams } from 'react-router-dom';
import PageBanner from '../components/PageBanner';
import { englishLevels } from '../data/idiomas';
import NotFound from './NotFound';

const card = 'rounded-2xl border border-gray-100 bg-white p-6 shadow-sm';

export function EnglishCourses() {
  return (
    <>
      <PageBanner title="Cursos de Inglés" description="Explora los niveles de inglés del Centro de Idiomas." />
      <section className="mx-auto max-w-6xl px-6 py-16">
        <p className="text-secondary/70">
          Programa de formación en inglés con acompañamiento docente, herramientas digitales, actividades prácticas y aprendizaje autónomo.
        </p>
        <p className="mt-3 font-semibold text-secondary">Intensidad: 695 horas · Cuatro niveles de aprendizaje.</p>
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
    { title: 'Habilidades comunicativas', text: 'Comprensión, conversación, lectura y escritura orientadas a contextos cotidianos, académicos y laborales.' },
    { title: 'Intensidad horaria', text: 'El programa completo A1–B2 tiene una intensidad de 695 horas. Las horas específicas de este nivel requieren confirmación académica.' },
    { title: 'Modalidad', text: 'Clases virtuales en vivo por Zoom y seguimiento en Q10.' },
    { title: 'Duración', text: 'La organización por periodos se valida con el área académica.' },
    { title: 'Público objetivo', text: 'Estudiantes que buscan fortalecer sus oportunidades académicas, personales y laborales.' },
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
    { title: 'Preparación para el examen', text: 'EDUTECN incorpora una ruta de preparación y evaluación orientada al examen TOEFL para fortalecer las competencias lingüísticas.' },
    { title: 'Información general', text: 'La disponibilidad de fechas, costos y modalidades debe confirmarse con el área académica antes de realizar la inscripción.' },
  ];
  const questions = [
    { question: '¿Qué examen TOEFL necesito?', answer: 'Depende de los requisitos de la institución o del proceso al que deseas aplicar.' },
    { question: '¿Cuándo y dónde puedo presentarlo?', answer: 'Las fechas, sedes y modalidades deben consultarse directamente con EDUTECN y con el canal oficial correspondiente.' },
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
