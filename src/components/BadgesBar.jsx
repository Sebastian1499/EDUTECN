import { badges } from '../data/siteData';
import Icon from './Icon';

export default function BadgesBar() {
  return (
    <section id="comunidad" className="benefits-band" aria-label="Beneficios de EDUTECN">
      <ul className="benefits-grid">
        {badges.map((badge) => (
          <li key={badge.label} className="benefit-card">
            <span className="benefit-icon">
              <Icon name={badge.icon} className="h-6 w-6" />
            </span>
            <span>{badge.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
