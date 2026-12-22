import { Link, useParams } from 'react-router-dom';
import Seo from '../components/Seo';
import { admissionPages } from '../data/portal';
import NotFound from './NotFound';

export function AdmissionHero({ title, description }) {
  return (
    <>
      <Seo title={title} description={description || `${title} de EDUTECN.`} />
      <section className="page-hero">
        <div className="page-hero__inner">
          <div className="page-hero__copy">
            <p className="page-hero__eyebrow"><span aria-hidden="true" />Admisiones</p>
            <h1>{title}</h1>
            <span className="page-hero__accent" aria-hidden="true" />
            {description && <p className="page-hero__description">{description}</p>}
          </div>
        </div>
      </section>
    </>
  );
}

export function AdmissionIndex() {
  return (
    <>
      <AdmissionHero title="Admisiones" description="Encuentra información para iniciar tu formación." />
      <section className="admission-page" aria-labelledby="admission-index-title">
        <div className="admission-heading">
          <p className="admission-kicker">Tu camino en EDUTECN</p>
          <h2 id="admission-index-title">Todo sobre tu proceso de admisión</h2>
          <p>Te acompañamos en cada paso para que inicies tu formación técnica con nosotros.</p>
        </div>
        <div className="admission-index-grid">
          {admissionPages.map((page, index) => (
            <Link key={page.slug} to={page.to || `/admisiones/${page.slug}`} className="admission-index-card">
              <span className="admission-index-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <h3>{page.title}</h3>
              <span className="admission-index-link">Conocer más <span aria-hidden="true">→</span></span>
            </Link>
          ))}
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

export function AdmissionDetail() {
  const { slug } = useParams();
  const page = admissionPages.find((item) => item.slug === slug);
  if (!page) return <NotFound />;

  return (
    <>
      <AdmissionHero title={page.title} />
      <div className="admission-detail-layout">
        <article className="admission-detail-content">
          <p className="admission-kicker">Información de admisiones</p>
          <h2>{page.title}</h2>
          <p>{page.text}</p>
          <div className="admission-detail-contact">
            <span>¿Necesitas más información?</span>
            <Link to="/contacto">Contactar a EDUTECN <span aria-hidden="true">→</span></Link>
          </div>
        </article>
        <nav className="admission-detail-nav" aria-label="Secciones de Admisiones">
          <p className="admission-kicker">Explora</p>
          <h2>Admisiones</h2>
          <ul>
            {admissionPages.map((item) => (
              <li key={item.slug}>
                <Link to={item.to || `/admisiones/${item.slug}`} aria-current={item.slug === slug ? 'page' : undefined}>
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
