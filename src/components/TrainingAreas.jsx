import Icon from './Icon';

// Áreas temáticas orientativas, no una afirmación de programas disponibles.
const areas = [
  { title: 'Ingeniería de Sistemas', icon: 'sistemas', description: 'Explora soluciones y herramientas para el mundo digital.' },
  { title: 'Inteligencia Artificial', icon: 'inteligencia', description: 'Conoce aplicaciones de la tecnología inteligente.' },
  { title: 'Ciencia de Datos', icon: 'datos', description: 'Descubre cómo los datos ayudan a tomar decisiones.' },
  { title: 'Desarrollo Web', icon: 'codigo', description: 'Aprende sobre la creación de experiencias digitales.' },
  { title: 'Ciberseguridad', icon: 'seguridad', description: 'Conoce los fundamentos de la protección digital.' },
  { title: 'Transformación Digital', icon: 'globe', description: 'Explora nuevas formas de impulsar las organizaciones.' },
];

export default function TrainingAreas() {
  return (
    <section className="areas-section">
      <div className="areas-inner reveal">
        <div className="areas-heading">
          <span className="eyebrow">Nuestras áreas</span>
          <h2>Áreas de Formación</h2>
          <p>Conocimiento para un mejor mañana</p>
          <p className="areas-note">Áreas temáticas orientativas. Consulta los programas disponibles en nuestra oferta académica.</p>
        </div>
        <div className="areas-grid">
          {areas.map((area) => (
            <article key={area.title} className="area-card">
              <Icon name={area.icon} className="h-8 w-8" />
              <h3>{area.title}</h3>
              <p>{area.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
