import Seo from './Seo';

export default function PageBanner({ title, description, variant = 'standard', eyebrow }) {
  const seo = <Seo title={title} description={description || `${title} de EDUTECN.`} />;

  if (variant === 'program') {
    return (
      <>
        {seo}
        <section className="page-hero">
          <div className="page-hero__inner">
            <div className="page-hero__copy">
              <p className="page-hero__eyebrow"><span aria-hidden="true" />Programa técnico · {eyebrow}</p>
              <h1>{title}</h1>
              <span className="page-hero__accent" aria-hidden="true" />
              {description && <p className="page-hero__description">{description}</p>}
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      {seo}
      <section className="bg-gradient-to-br from-secondary via-primary to-teal py-16 text-center text-white">
        <div className="mx-auto max-w-3xl px-6">
          <h1 className="text-3xl font-bold sm:text-4xl">{title}</h1>
          {description && <p className="mt-4 text-white/85">{description}</p>}
        </div>
      </section>
    </>
  );
}
