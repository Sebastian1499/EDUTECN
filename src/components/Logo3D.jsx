import logo from '../assets/Gemini_Generated_Image_64dffr64dffr64df.jpg';

export default function Logo3D() {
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
