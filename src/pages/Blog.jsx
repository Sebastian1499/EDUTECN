import PageBanner from '../components/PageBanner';
import { blogPlaceholder } from '../data/siteData';

const formatDate = (value) =>
  new Date(value).toLocaleDateString('es-CO', { year: 'numeric', month: 'long', day: 'numeric' });

export default function Blog() {
  return (
    <>
      <PageBanner title="Blog" description="Ejemplos de publicaciones pendientes de validación institucional." eyebrow="Ideas, aprendizaje y comunidad" />

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="page-section-heading">
          <p className="page-kicker">Actualidad EDUTECN</p>
          <h2 className="mt-2 font-serif text-3xl font-bold text-secondary sm:text-4xl">Historias para inspirarte</h2>
        </div>
        <div className="page-program-grid mt-9">
          {blogPlaceholder.map((post) => (
            <article key={post.id} className="portal-card portal-card--article flex flex-col">
              <div className="article-art" aria-hidden="true"><span>EDUTECN</span></div>
              <div className="flex flex-1 flex-col p-6">
                <span className="page-kicker">
                  {formatDate(post.date)}
                </span>
                <h2 className="mt-2 font-serif text-xl font-bold text-secondary">{post.title}</h2>
                <p className="mt-2 flex-1 text-sm text-secondary/70">{post.excerpt}</p>
                <span className="mt-5 text-sm font-semibold text-primary">Próximamente en EDUTECN <span aria-hidden="true">→</span></span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
