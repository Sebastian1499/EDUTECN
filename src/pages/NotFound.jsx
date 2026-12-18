import { Link } from 'react-router-dom';
import PageBanner from '../components/PageBanner';

export default function NotFound() {
  return (
    <>
      <PageBanner title="Página no encontrada" description="No logramos encontrar este contenido. Puedes volver al inicio y seguir explorando EDUTECN." eyebrow="Error 404" />
      <section className="mx-auto flex max-w-4xl justify-center px-6 py-16">
        <div className="portal-card portal-card--highlight w-full max-w-2xl p-8 text-center sm:p-12">
          <p className="font-serif text-7xl font-bold text-primary">404</p>
          <h2 className="mt-2 text-xl font-semibold text-secondary">Este camino no está disponible</h2>
          <Link to="/" className="button-primary mt-7">Volver al inicio <span aria-hidden="true">→</span></Link>
        </div>
      </section>
    </>
  );
}
