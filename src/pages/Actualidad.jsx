import { Link, useParams } from 'react-router-dom';
import Seo from '../components/Seo';
import { publicationPages, publications } from '../data/portal';
import NotFound from './NotFound';

const illustrations = {
  noticias: (
    <>
      <path d="M7 6.5h15v19H7z" fill="#fff" stroke="#0B2E6B" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M10 10h9v4h-9z" fill="#C62828" />
      <path d="M10 17h9M10 20h9M10 23h6" stroke="#0B2E6B" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M7 10H4.5v13A2.5 2.5 0 0 0 7 25.5" fill="#C8D9FA" stroke="#0B2E6B" strokeWidth="1.5" />
    </>
  ),
  eventos: (
    <>
      <rect x="5" y="7" width="22" height="19" rx="3" fill="#fff" stroke="#0B2E6B" strokeWidth="1.5" />
      <path d="M5 13h22" stroke="#0B2E6B" strokeWidth="1.5" />
      <path d="M10 5v4M22 5v4" stroke="#C62828" strokeWidth="2" strokeLinecap="round" />
      <path d="M10 17h2v2h-2zM15 17h2v2h-2zM20 17h2v2h-2zM10 21h2v2h-2z" fill="#809DD1" />
      <circle cx="21" cy="22" r="3" fill="#C62828" />
    </>
  ),
  convocatorias: (
    <>
      <path d="M5 14h5l11-6v15l-11-6H5z" fill="#fff" stroke="#0B2E6B" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M10 17l2 8H8l-2-8" fill="#C8D9FA" stroke="#0B2E6B" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M21 12c2 0 3 1.5 3 3.5S23 19 21 19" stroke="#C62828" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M26 10l2-2M27 15.5h2M26 21l2 2" stroke="#C62828" strokeWidth="1.5" strokeLinecap="round" />
    </>
  ),
  'actividades-academicas': (
    <>
      <path d="M4.5 8.5c4-1.2 7.5-.5 11.5 2v15c-4-2.5-7.5-3.2-11.5-2z" fill="#fff" stroke="#0B2E6B" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M27.5 8.5c-4-1.2-7.5-.5-11.5 2v15c4-2.5 7.5-3.2 11.5-2z" fill="#C8D9FA" stroke="#0B2E6B" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M8 12c2-.2 3.5.1 5 1M8 16c2-.2 3.5.1 5 1M19 13c1.5-.9 3-1.2 5-1M19 17c1.5-.9 3-1.2 5-1" stroke="#0B2E6B" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M24 4v5l-2-1-2 1V5" fill="#C62828" />
    </>
  ),
};

function NewsIllustration({ category }) {
  return <svg viewBox="0 0 32 32" width="32" height="32" fill="none" aria-hidden="true">{illustrations[category]}</svg>;
}

export function NewsHero({ title, description }) {
  return (
    <>
      <Seo title={title} description={description} />
      <section className="page-hero">
        <div className="page-hero__inner">
          <div className="page-hero__copy">
            <p className="page-hero__eyebrow"><span aria-hidden="true" />Actualidad EDUTECN</p>
            <h1>{title}</h1>
            <span className="page-hero__accent" aria-hidden="true" />
            {description && <p className="page-hero__description">{description}</p>}
          </div>
        </div>
      </section>
    </>
  );
}

export function NewsIndex() {
  return (
    <>
      <NewsHero title="Noticias y Eventos" description="Conoce la actualidad de nuestra comunidad educativa." />
      <section className="news-page" aria-labelledby="news-index-title">
        <div className="news-heading">
          <p className="news-kicker">Actualidad EDUTECN</p>
          <h2 id="news-index-title">Explora nuestra actualidad</h2>
        </div>
        <div className="news-categories">
          {publicationPages.map((page) => (
            <Link key={page.slug} to={`/actualidad/${page.slug}`} className="news-category">
              <span className="news-icon"><NewsIllustration category={page.slug} /></span>
              <h3>{page.title}</h3>
              <span className="news-category-link">Explorar sección <span aria-hidden="true">→</span></span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

export function NewsCategory() {
  const { slug } = useParams();
  const category = publicationPages.find((item) => item.slug === slug);
  if (!category) return <NotFound />;
  const posts = publications.filter((post) => post.category === slug);

  return (
    <>
      <NewsHero title={category.title} description="Actualidad de la comunidad EDUTECN." />
      <section className="news-page" aria-labelledby="news-category-title">
        <Link to="/noticias" className="news-back">← Ver toda la actualidad</Link>
        <div className="news-heading news-category-heading">
          <p className="news-kicker">Actualidad EDUTECN</p>
          <h2 id="news-category-title">{category.title}</h2>
        </div>
        {posts.length ? (
          <div className="news-post-grid">
            {posts.map((post) => (
              <article key={post.id} className="news-post">
                <p className="news-post-label">{post.date}</p>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
              </article>
            ))}
          </div>
        ) : (
          <div className="news-empty">
            <span className="news-icon"><NewsIllustration category={slug} /></span>
            <p>Por ahora no hay publicaciones oficiales disponibles en esta sección.</p>
          </div>
        )}
        <nav className="news-navigation" aria-label="Secciones de Noticias y Eventos">
          <h2>Explora otras secciones</h2>
          <ul>
            {publicationPages.map((page) => (
              <li key={page.slug}>
                <Link to={`/actualidad/${page.slug}`} aria-current={page.slug === slug ? 'page' : undefined}>
                  {page.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </section>
    </>
  );
}
