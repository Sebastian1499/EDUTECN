import { Link, useParams } from 'react-router-dom';
import Seo from '../components/Seo';
import { englishLevels, languageImage } from '../data/idiomas';
import NotFound from './NotFound';

function LanguageHero({ title, description, eyebrow = 'Centro de Idiomas' }) {
  return (
    <>
      <Seo title={title} description={description} />
      <section className="page-hero">
        <div className="page-hero__inner">
          <div className="page-hero__copy">
            <p className="page-hero__eyebrow"><span aria-hidden="true" />{eyebrow}</p>
            <h1>{title}</h1>
            <span className="page-hero__accent" aria-hidden="true" />
            <p className="page-hero__description">{description}</p>
          </div>
        </div>
      </section>
    </>
  );
}

export function LanguageIndex() {
  return (
    <>
      <LanguageHero title="Centro de Idiomas" description="Explora nuestros cursos de inglés e información sobre TOEFL." />
      <section className="language-page" aria-labelledby="language-index-title">
        <div className="language-intro">
          <div>
            <p className="language-kicker">Aprende inglés</p>
            <h2 id="language-index-title">Explora el Centro de Idiomas</h2>
            <p>Programa de formación en inglés con acompañamiento docente, herramientas digitales, actividades prácticas y aprendizaje autónomo.</p>
          </div>
          <div className="language-stat"><strong>695</strong><span>horas en el programa completo A1–B2</span></div>
        </div>
        <div className="language-options">
          <article className="language-option language-option-image">
            <img src={languageImage} alt="" loading="lazy" />
            <div className="language-option-content">
              <p className="language-kicker">A1 · A2 · B1 · B2</p>
              <h3>Cursos de Inglés</h3>
              <p>Explora los niveles de inglés del Centro de Idiomas.</p>
              <Link to="/centro-idiomas/cursos-ingles">Conoce los cursos <span aria-hidden="true">→</span></Link>
            </div>
          </article>
          <article className="language-option language-option-toefl">
            <div className="language-option-content">
              <p className="language-kicker">Información y preparación</p>
              <h3>Certificaciones TOEFL</h3>
              <p>Información general sobre TOEFL y la preparación para el examen.</p>
              <Link to="/centro-idiomas/toefl">Conoce TOEFL <span aria-hidden="true">→</span></Link>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}

export function EnglishCourses() {
  return (
    <>
      <LanguageHero title="Cursos de Inglés" description="Explora los niveles de inglés del Centro de Idiomas." />
      <section className="language-page" aria-labelledby="english-courses-title">
        <div className="language-intro">
          <div>
            <p className="language-kicker">Tu aprendizaje, paso a paso</p>
            <h2 id="english-courses-title">Conoce nuestros niveles</h2>
            <p>Programa de formación en inglés con acompañamiento docente, herramientas digitales, actividades prácticas y aprendizaje autónomo.</p>
          </div>
          <div className="language-stat"><strong>695</strong><span>horas · Cuatro niveles de aprendizaje</span></div>
        </div>
        <div className="language-level-grid">
          {englishLevels.map((level) => (
            <article key={level.slug} className="language-level-card">
              <div className="language-level-image">
                <img src={level.image} alt="" loading="lazy" />
                <span>Nivel {level.name}</span>
              </div>
              <div className="language-level-content">
                <h3>Inglés · {level.name}</h3>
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
      <LanguageHero title={`Inglés · Nivel ${level.name}`} description={level.description} />
      <section className="language-page">
        <Link className="language-back" to="/centro-idiomas/cursos-ingles">← Todos los niveles</Link>
        <div className="language-detail-intro">
          <img src={level.image} alt="" />
          <div>
            <p className="language-kicker">Nivel {level.name}</p>
            <h2>Descripción del nivel</h2>
            <p>{level.description} {level.skills}</p>
            <div className="language-actions">
              <Link to="/inscripciones" className="button-primary">Proceso de inscripción</Link>
              <Link to="/contacto" className="button-outline">Contactar</Link>
            </div>
          </div>
        </div>
        <div className="language-section-heading">
          <p className="language-kicker">Información del curso</p>
          <h2>Conoce este nivel</h2>
        </div>
        <div className="language-info-grid">
          {fields.map((field) => (
            <section key={field.title} className="language-info-card">
              <h3>{field.title}</h3>
              <p>{field.text}</p>
            </section>
          ))}
        </div>
        <section className="language-callout">
          <div>
            <h2>Proceso de inscripción</h2>
            <p>Consulta el proceso general de inscripción y confirma con EDUTECN las condiciones para este nivel.</p>
          </div>
          <Link to="/inscripciones" className="button-primary">Proceso de inscripción</Link>
        </section>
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
      <LanguageHero title="Certificaciones TOEFL" description="Información general sobre TOEFL y la preparación para el examen." />
      <section className="language-page">
        <Link className="language-back" to="/centro-idiomas">← Centro de Idiomas</Link>
        <div className="language-section-heading language-first-heading">
          <p className="language-kicker">Información general</p>
          <h2>Conoce TOEFL</h2>
        </div>
        <div className="language-info-grid language-toefl-grid">
          {sections.map((section) => (
            <section key={section.title} className="language-info-card">
              <h3>{section.title}</h3>
              <p>{section.text}</p>
            </section>
          ))}
        </div>
        <section className="language-faq">
          <div className="language-section-heading">
            <p className="language-kicker">Resuelve tus inquietudes</p>
            <h2>Preguntas frecuentes</h2>
          </div>
          <div className="language-faq-list">
            {questions.map((item) => (
              <div key={item.question}>
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="language-callout">
          <div>
            <h2>Contacto</h2>
            <p>Comunícate con EDUTECN para consultar la información disponible.</p>
          </div>
          <Link to="/contacto" className="button-primary">Contactar</Link>
        </section>
      </section>
    </>
  );
}
