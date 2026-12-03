import logoDark from '../assets/edutecn-logo-transparente.png';
import logoLight from '../assets/edutecn-logo-claro.png';

// variant="light" usa la versión con texto blanco para fondos azules (footer).
export default function Logo3D({ variant = 'dark' }) {
  const logo = variant === 'light' ? logoLight : logoDark;
  return (
    // Cada capa recorta el mismo archivo original para no redibujar el logo.
    <span className="logo3d" style={{ '--logo-image': `url("${logo}")` }} aria-hidden="true">
      <span className="logo3d-layer logo3d-diamond" />
      <span className="logo3d-layer logo3d-letter" />
      <span className="logo3d-layer logo3d-name" />
      <span className="logo3d-layer logo3d-tagline" />
    </span>
  );
}
