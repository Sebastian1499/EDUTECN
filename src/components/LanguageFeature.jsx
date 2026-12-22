import { Link } from 'react-router-dom';
import { languageBannerImage, languageImage } from '../data/idiomas';

const levels = [
  { code: 'A1', name: 'Principiante', tone: '#1E5EFF' },
  { code: 'A2', name: 'Básico', tone: '#4A3FA8' },
  { code: 'B1', name: 'Intermedio', tone: '#6B3A9A' },
  { code: 'B2', name: 'Intermedio alto', tone: '#D62828' },
];

export default function LanguageFeature() {
  return (
    <section className="language-section" aria-labelledby="idiomas-title">
      <div className="language-banner reveal">
        <div
          className="language-media"
          role="img"
          aria-label="Estudiante de inglés con la bandera del Reino Unido, el Big Ben y una cabina telefónica de fondo"
          style={{
            '--language-banner-image': `url("${languageBannerImage}")`,
            '--language-fallback-image': `url("${languageImage}")`,
          }}
        />
        <div className="language-content">
          <h2 id="idiomas-title" className="language-title">Centro de Idiomas</h2>
          <p className="language-subtitle">Aprende Inglés</p>
          <ul className="language-levels">
            {levels.map((level) => (
              <li key={level.code}>
                <Link
                  to={`/centro-idiomas/cursos-ingles/${level.code.toLowerCase()}`}
                  className="language-level"
                  style={{ '--tone': level.tone }}
                >
                  <strong>{level.code}</strong>
                  <span>{level.name}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link to="/centro-idiomas/cursos-ingles" className="language-cta">
            Comienza a aprender
          </Link>
        </div>
      </div>
    </section>
  );
}
