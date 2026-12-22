import Seo from '../components/Seo';
import ContactForm from '../components/ContactForm';
import { site, socialLinks } from '../data/siteData';

function ContactIllustration({ type }) {
  return (
    <svg viewBox="0 0 32 32" width="32" height="32" fill="none" aria-hidden="true">
      {type === 'location' ? (
        <>
          <path d="M25 13c0 6-9 13-9 13S7 19 7 13a9 9 0 1 1 18 0Z" fill="#fff" stroke="#0B2E6B" strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="16" cy="13" r="3" fill="#C62828" />
          <path d="M9 26.5c-2 .4-3 1-3 1.5 0 1 4.5 2 10 2s10-1 10-2c0-.5-1-1.1-3-1.5" stroke="#809DD1" strokeWidth="1.5" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d="M8 5h4l2 5-2.5 2.5a15 15 0 0 0 8 8L22 18l5 2v4c0 1.7-1.3 3-3 3C13.5 26.5 5.5 18.5 5 8c0-1.7 1.3-3 3-3Z" fill="#fff" stroke="#0B2E6B" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M19 6a8 8 0 0 1 7 7M19 10a4 4 0 0 1 3 3" stroke="#C62828" strokeWidth="1.6" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}

export default function Contacto() {
  return (
    <>
      <Seo
        title="Contacto"
        description="Comunícate con EDUTECN. Estamos para ayudarte."
      />

      <section className="page-hero">
        <div className="page-hero__inner">
          <div className="page-hero__copy">
            <p className="page-hero__eyebrow"><span aria-hidden="true" />Contacto EDUTECN</p>
            <h1>Contáctanos</h1>
            <span className="page-hero__accent" aria-hidden="true" />
            <p className="page-hero__description">Resolvemos tus dudas y te acompañamos en el proceso.</p>
          </div>
        </div>
      </section>

      <section className="contact-page" aria-label="Información de contacto">
        <div className="contact-form-panel">
          <p className="contact-kicker">Estamos para ayudarte</p>
          <h2>Envíanos un mensaje</h2>
          <p className="contact-demo-notice">
            Formulario de demostración: por ahora no envía datos a ningún servidor.
          </p>
          <div className="contact-form">
            <ContactForm />
          </div>
        </div>

        <aside className="contact-details" aria-labelledby="contact-details-title">
          <div className="contact-details-heading">
            <p className="contact-kicker">Conéctate con EDUTECN</p>
            <h2 id="contact-details-title">Canales de atención</h2>
          </div>
          <div className="contact-info-card">
            <span className="contact-info-icon"><ContactIllustration type="location" /></span>
            <div>
              <h3>Dirección</h3>
              <p>{site.address}</p>
              {site.mapUrl && (
                <a href={site.mapUrl} target="_blank" rel="noopener noreferrer">
                  Ver ubicación <span aria-hidden="true">↗</span>
                </a>
              )}
            </div>
          </div>
          <div className="contact-info-card">
            <span className="contact-info-icon"><ContactIllustration type="phone" /></span>
            <div>
              <h3>Teléfonos y WhatsApp</h3>
              <div className="contact-phones">
                {site.phoneNumbers.map((phone) => <p key={phone}>{phone}</p>)}
              </div>
              <p className="contact-hours">{site.officeHours}</p>
            </div>
          </div>
          {socialLinks.length > 0 && (
            <div className="contact-info-card contact-social-card">
              <h3>Redes sociales</h3>
              <div className="contact-social-links">
                {socialLinks.map((social) => (
                  <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer">
                    {social.label} <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            </div>
          )}
          <div className="contact-info-card contact-institutional">
            <h3>Atención institucional</h3>
            <p>Alexandra Contreras atiende las consultas del portal en el horario indicado por la institución.</p>
          </div>
        </aside>
      </section>
    </>
  );
}
