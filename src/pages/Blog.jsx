import { blogPlaceholder } from '../data/siteData';
import { NewsHero } from './Actualidad';

const formatDate = (value) =>
  new Date(`${value}T00:00:00Z`).toLocaleDateString('es-CO', { timeZone: 'UTC', year: 'numeric', month: 'long', day: 'numeric' });

export default function Blog() {
  return (
    <>
      <NewsHero
        title="Blog"
        description="Ejemplos de publicaciones pendientes de validación institucional."
      />
      <section className="news-page" aria-labelledby="blog-examples-title">
        <div className="news-heading">
          <p className="news-kicker">Pendiente de validación</p>
          <h2 id="blog-examples-title">Ejemplos de publicaciones</h2>
          <p>Estos ejemplos están pendientes de validación institucional y no son publicaciones oficiales.</p>
        </div>
        <div className="news-post-grid">
          {blogPlaceholder.map((post) => (
            <article key={post.id} className="news-post">
              <p className="news-post-label">Ejemplo · {formatDate(post.date)}</p>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
