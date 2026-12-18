import ContactForm from '../components/ContactForm';
import Icon from '../components/Icon';
import PageBanner from '../components/PageBanner';
import { site, socialLinks } from '../data/siteData';

export default function Contacto() {
  return (
    <>
      <PageBanner title="Contáctanos" description="Resolvemos tus dudas y te acompañamos en el proceso." eyebrow="Estamos para ayudarte" />

      <section className="mx-auto grid max-w-6xl gap-10 px-6 py-16 lg:grid-cols-3">
        <div className="portal-card portal-card--statement p-6 sm:p-8 lg:col-span-2">
          <p className="page-kicker">Atención EDUTECN</p>
          <h2 className="mt-2 font-serif text-3xl font-bold text-secondary">Envíanos un mensaje</h2>
          <p className="mt-1 text-sm text-secondary/70">
            Formulario de demostración: por ahora no envía datos a ningún servidor.
          </p>
          <div className="mt-6">
            <ContactForm />
          </div>
        </div>

        <div className="space-y-4">
          <div className="portal-card flex items-start gap-4 p-6">
            <span className="contact-icon"><Icon name="map-pin" className="h-5 w-5 shrink-0" /></span>
            <div>
              <h3 className="text-sm font-semibold text-secondary">Dirección</h3>
              <p className="text-sm text-secondary/70">{site.address}</p>
              {site.mapUrl && (
                <a href={site.mapUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm font-semibold text-primary">
                  Ver ubicación
                </a>
              )}
            </div>
          </div>
          <div className="portal-card flex items-start gap-4 p-6">
            <span className="contact-icon"><Icon name="phone" className="h-5 w-5 shrink-0" /></span>
            <div>
              <h3 className="text-sm font-semibold text-secondary">Teléfonos y WhatsApp</h3>
              <div className="mt-1 space-y-1 text-sm text-secondary/70">
                {site.phoneNumbers.map((phone) => <p key={phone}>{phone}</p>)}
              </div>
              <p className="mt-2 text-xs text-secondary/70">{site.officeHours}</p>
            </div>
          </div>
          {socialLinks.length > 0 && (
            <div className="portal-card p-6">
              <h3 className="text-sm font-semibold text-secondary">Redes sociales</h3>
              <div className="mt-2 flex flex-wrap gap-3">
                {socialLinks.map((social) => (
                  <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-primary">
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          )}
          <div className="portal-card p-6">
            <h3 className="text-sm font-semibold text-secondary">Atención institucional</h3>
            <p className="mt-2 text-sm text-secondary/70">Alexandra Contreras atiende las consultas del portal en el horario indicado por la institución.</p>
          </div>
        </div>
      </section>
    </>
  );
}
