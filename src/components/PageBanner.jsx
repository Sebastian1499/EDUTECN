import Seo from './Seo';

export default function PageBanner({ title, description }) {
  return (
    <>
      <Seo title={title} description={description || `${title} de EDUTECN.`} />
      <section className="bg-gradient-to-br from-secondary via-primary to-teal py-16 text-center text-white">
        <div className="mx-auto max-w-3xl px-6">
          <h1 className="text-3xl font-bold sm:text-4xl">{title}</h1>
          {description && <p className="mt-4 text-white/85">{description}</p>}
        </div>
      </section>
    </>
  );
}
