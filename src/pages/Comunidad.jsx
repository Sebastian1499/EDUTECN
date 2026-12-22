import { Link, useParams } from 'react-router-dom';
import Seo from '../components/Seo';
import { communityPages } from '../data/portal';
import NotFound from './NotFound';

const illustrations = {
  'bienestar-institucional': (
    <>
      <path d="M16 25S5 18.5 5 11.5c0-5.3 7-7.5 11-2.2 4-5.3 11-3.1 11 2.2C27 18.5 16 25 16 25Z" fill="#fff" stroke="#0B2E6B" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M9 16h3l1.5-3 2.5 6 2-4 1 1h4" stroke="#C62828" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  biblioteca: (
    <>
      <path d="M4.5 8.5c4-1.2 7.5-.5 11.5 2v15c-4-2.5-7.5-3.2-11.5-2z" fill="#fff" stroke="#0B2E6B" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M27.5 8.5c-4-1.2-7.5-.5-11.5 2v15c4-2.5 7.5-3.2 11.5-2z" fill="#C8D9FA" stroke="#0B2E6B" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M8 12c2-.2 3.5.1 5 1M8 16c2-.2 3.5.1 5 1M19 13c1.5-.9 3-1.2 5-1M19 17c1.5-.9 3-1.2 5-1" stroke="#0B2E6B" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M24 4v5l-2-1-2 1V5" fill="#C62828" />
    </>
  ),
  q10: (
    <>
      <rect x="6" y="5" width="20" height="22" rx="3" fill="#fff" stroke="#0B2E6B" strokeWidth="1.5" />
      <path d="M6 11h20" stroke="#0B2E6B" strokeWidth="1.5" />
      <circle cx="9.5" cy="8" r="1" fill="#C62828" />
      <circle cx="12.5" cy="8" r="1" fill="#809DD1" />
      <path d="M11 15h10M11 19h7M11 23h5" stroke="#0B2E6B" strokeWidth="1.5" strokeLinecap="round" />
      <path d="m20 21 2 2 3-4" stroke="#C62828" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  'microsoft-teams': (
    <>
      <rect x="4" y="5.5" width="24" height="18" rx="3" fill="#fff" stroke="#0B2E6B" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="2.5" fill="#C8D9FA" stroke="#0B2E6B" strokeWidth="1.3" />
      <circle cx="20" cy="12" r="2.5" fill="#C8D9FA" stroke="#0B2E6B" strokeWidth="1.3" />
      <path d="M7.5 20c.5-2.5 2-4 4.5-4s4 1.5 4.5 4M15.5 20c.5-2.5 2-4 4.5-4s4 1.5 4.5 4" stroke="#0B2E6B" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M11 27h10M16 23.5V27" stroke="#C62828" strokeWidth="1.6" strokeLinecap="round" />
    </>
  ),
  egresados: (
    <>
      <path d="m3.5 12 12.5-6 12.5 6L16 18z" fill="#fff" stroke="#0B2E6B" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M9 15v6c0 2 3 4 7 4s7-2 7-4v-6" fill="#C8D9FA" stroke="#0B2E6B" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M28.5 12v8" stroke="#C62828" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="28.5" cy="21.5" r="1.5" fill="#C62828" />
    </>
  ),
};

function CommunityIllustration({ category }) {
  return <svg viewBox="0 0 32 32" width="32" height="32" fill="none" aria-hidden="true">{illustrations[category]}</svg>;
}

function CommunityHero({ title, description }) {
  return (
    <>
      <Seo title={title} description={description || `${title} de EDUTECN.`} />
      <section className="page-hero">
        <div className="page-hero__inner">
          <div className="page-hero__copy">
            <p className="page-hero__eyebrow"><span aria-hidden="true" />Comunidad EDUTECN</p>
            <h1>{title}</h1>
            <span className="page-hero__accent" aria-hidden="true" />
            {description && <p className="page-hero__description">{description}</p>}
          </div>
        </div>
      </section>
    </>
  );
}

export function CommunityIndex() {
  return (
    <>
      <CommunityHero title="Comunidad" description="Espacios y recursos para nuestra comunidad educativa." />
      <section className="community-page" aria-labelledby="community-index-title">
        <div className="community-heading">
          <p className="community-kicker">Comunidad EDUTECN</p>
          <h2 id="community-index-title">Explora los espacios y recursos para ti</h2>
        </div>
        <div className="community-grid">
          {communityPages.map((page) => (
            <Link key={page.slug} to={`/comunidad/${page.slug}`} className="community-card">
              <span className="community-icon"><CommunityIllustration category={page.slug} /></span>
              <h3>{page.title}</h3>
              <span className="community-card-link">Conocer más <span aria-hidden="true">→</span></span>
            </Link>
          ))}
        </div>
        <div className="community-contact">
          <div>
            <h2>¿Necesitas más información?</h2>
            <p>Comunícate con EDUTECN para recibir orientación.</p>
          </div>
          <Link to="/contacto" className="button-primary">Contactar a EDUTECN</Link>
        </div>
      </section>
    </>
  );
}

export function CommunityDetail() {
  const { slug } = useParams();
  const page = communityPages.find((item) => item.slug === slug);
  if (!page) return <NotFound />;

  return (
    <>
      <CommunityHero title={page.title} />
      <div className="community-detail-layout">
        <article className="community-detail-content">
          <span className="community-icon"><CommunityIllustration category={page.slug} /></span>
          <p className="community-kicker">Comunidad EDUTECN</p>
          <h2>{page.title}</h2>
          <p className="community-detail-text">
            {page.text || 'La información oficial de esta sección está pendiente de publicación. Para más detalles, contáctanos.'}
          </p>
          {page.externalUrl && (
            <a href={page.externalUrl} target="_blank" rel="noopener noreferrer" className="button-primary community-external">
              Ir a {page.title} <span aria-hidden="true">↗</span>
            </a>
          )}
          <div className="community-detail-contact">
            <span>¿Necesitas más información?</span>
            <Link to="/contacto">Contactar a EDUTECN <span aria-hidden="true">→</span></Link>
          </div>
        </article>
        <nav className="community-detail-nav" aria-label="Secciones de Comunidad">
          <p className="community-kicker">Explora</p>
          <h2>Comunidad</h2>
          <ul>
            {communityPages.map((item) => (
              <li key={item.slug}>
                <Link to={`/comunidad/${item.slug}`} aria-current={item.slug === slug ? 'page' : undefined}>
                  {item.title}<span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
}
