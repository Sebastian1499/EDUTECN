import { Link } from 'react-router-dom';
import PageBanner from '../components/PageBanner';

const steps = [
  { title: 'Realiza la preinscripción', description: 'Completa el proceso oficial en la plataforma Q10.' },
  { title: 'Presenta los documentos', description: 'Radica documento de identidad, certificado de grado noveno y constancia de EPS.' },
  { title: 'Revisión de la información', description: 'EDUTECN revisará y comprobará el historial académico y los datos suministrados.' },
  { title: 'Firma de matrícula', description: 'Firma la matrícula y presenta el recibo de consignación.' },
  { title: 'Inicio de clases', description: 'Comienza según el calendario académico vigente.' },
];

export default function Inscripciones() {
  return (
    <>
      <PageBanner title="Inscripciones" description="Te acompañamos en cada paso para que inicies tu formación técnica con nosotros." eyebrow="Tu próximo paso empieza aquí" />

      <section id="admisiones" className="mx-auto max-w-4xl px-6 py-16">
        <div className="page-section-heading text-center">
          <p className="page-kicker">Admisiones EDUTECN</p>
          <h2 className="mt-2 font-serif text-3xl font-bold text-secondary sm:text-4xl">Proceso de inscripción</h2>
          <p className="mt-4 text-sm text-secondary/70">Proceso oficial de admisiones de EDUTECN.</p>
          <p className="mt-3 text-sm font-semibold text-primary">Inicio de clases previsto: 4 de febrero de 2027.</p>
        </div>
        <ol className="admission-timeline mt-10">
          {steps.map((step, index) => (
            <li key={step.title} className="admission-step portal-card">
              <span className="admission-step__number">
                {index + 1}
              </span>
              <div>
                <h3 className="font-semibold text-secondary">{step.title}</h3>
                <p className="mt-1 text-sm text-secondary/70">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="portal-card portal-card--highlight mt-8 p-6 text-left sm:p-8">
          <h3 className="font-semibold text-secondary">Documentos para la inscripción</h3>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-secondary/70">
            <li>Fotocopia del documento de identidad.</li>
            <li>Certificado de grado noveno.</li>
            <li>Constancia de afiliación a la EPS.</li>
          </ul>
          <a
            className="button-primary mt-5"
            href="https://EDUTECN.q10.com/Preinscripcion"
            target="_blank"
            rel="noopener noreferrer"
          >
            Ir a la preinscripción
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 pb-16 text-center">
        <p className="page-kicker">¿Necesitas orientación?</p>
        <h2 className="mt-2 font-serif text-3xl font-bold text-secondary sm:text-4xl">
          ¿Tienes preguntas sobre el proceso?
        </h2>
        <p className="mt-3 text-secondary/70">
          Nuestro equipo de admisiones está listo para ayudarte.
        </p>
        <Link to="/contacto" className="button-primary mt-6">
          Escríbenos
        </Link>
      </section>
    </>
  );
}
