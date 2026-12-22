import { Link } from 'react-router-dom';
import { AdmissionHero } from './Admisiones';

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
      <AdmissionHero
        title="Inscripciones"
        description="Te acompañamos en cada paso para que inicies tu formación técnica con nosotros."
      />

      <section id="admisiones" className="admission-page" aria-labelledby="admission-process-title">
        <Link className="admission-back" to="/admisiones">← Volver a Admisiones</Link>
        <div className="admission-heading admission-process-heading">
          <p className="admission-kicker">Paso a paso</p>
          <h2 id="admission-process-title">Proceso de inscripción</h2>
          <p>Proceso oficial de admisiones de EDUTECN.</p>
          <p className="admission-date">Inicio de clases previsto: 4 de febrero de 2027.</p>
        </div>
        <div className="admission-process-layout">
          <ol className="admission-steps">
            {steps.map((step, index) => (
              <li key={step.title}>
                <span className="admission-step-number">{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
          <aside className="admission-documents">
            <p className="admission-kicker">Prepárate</p>
            <h2>Documentos para la inscripción</h2>
            <ul>
              <li>Fotocopia del documento de identidad.</li>
              <li>Certificado de grado noveno.</li>
              <li>Constancia de afiliación a la EPS.</li>
            </ul>
            <a
              className="button-primary"
              href="https://EDUTECN.q10.com/Preinscripcion"
              target="_blank"
              rel="noopener noreferrer"
            >
              Ir a la preinscripción
            </a>
          </aside>
        </div>
        <div className="admission-contact">
          <div>
            <h2>¿Tienes preguntas sobre el proceso?</h2>
            <p>Nuestro equipo de admisiones está listo para ayudarte.</p>
          </div>
          <Link to="/contacto" className="button-primary">Escríbenos</Link>
        </div>
      </section>
    </>
  );
}
