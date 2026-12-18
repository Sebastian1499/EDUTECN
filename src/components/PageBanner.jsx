import Seo from './Seo';

export default function PageBanner({ title, description, eyebrow = 'EDUTECN · Educación para tu futuro' }) {
  return (
    <>
      <Seo title={title} description={description || `${title} de EDUTECN.`} />
      <section className="page-hero">
        <div className="page-hero__inner">
          <div className="page-hero__copy">
            <p className="page-hero__eyebrow"><span aria-hidden="true" />{eyebrow}</p>
            <h1>{title}</h1>
            <span className="page-hero__accent" aria-hidden="true" />
            {description && <p className="page-hero__description">{description}</p>}
          </div>
        </div>
      </section>
    </>
  );
}
