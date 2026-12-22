import { Link } from 'react-router-dom';
import { AdmissionHero } from './Admisiones';

export default function InscripcionesBachillerato() {
  return (
    <>
      <AdmissionHero title="Inscripciones Bachillerato" description="Bachillerato para jóvenes y adultos" />
      <section className="admission-page">
        <div className="admission-detail-content admission-bachillerato">
          <p className="admission-kicker">Inscripciones</p>
          <h2>Bachillerato para jóvenes y adultos</h2>
          <p>Muy pronto encontrarás aquí el formulario de inscripción.</p>
          <Link to="/contacto" className="button-primary">Contáctanos</Link>
        </div>
      </section>
    </>
  );
}
