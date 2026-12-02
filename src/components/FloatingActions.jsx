import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { site } from '../data/siteData';
import Icon from './Icon';

export default function FloatingActions() {
  const [notice, setNotice] = useState('');
  const { pathname, hash } = useLocation();

  const actionContent = (icon, label) => (
    <>
      <Icon name={icon} className="h-6 w-6 shrink-0" />
      <span className="floating-action-label">{label}</span>
    </>
  );

  return (
    <aside className="floating-actions" aria-label="Accesos rápidos">
      <nav className="floating-actions-list" aria-label="Acciones de contacto y admisiones">
        {/* Los canales pendientes muestran un aviso hasta configurar sus enlaces oficiales. */}
        {site.whatsappUrl ? (
          <a className="floating-action floating-action-chat" href={site.whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Consulta por Chat">
            {actionContent('whatsapp', 'Consulta por Chat')}
          </a>
        ) : (
          <button type="button" className="floating-action floating-action-chat" aria-label="Consulta por Chat" onClick={() => setNotice('El canal de WhatsApp aún no está configurado.')}>
            {actionContent('whatsapp', 'Consulta por Chat')}
          </button>
        )}
        <Link
          to="/inscripciones#admisiones"
          className="floating-action floating-action-admissions"
          aria-label="Admisiones"
          onClick={() => {
            setNotice('');
            if (pathname === '/inscripciones' && hash === '#admisiones') {
              document.getElementById('admisiones')?.scrollIntoView({
                behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
              });
            }
          }}
        >
          {actionContent('admisiones', 'Admisiones')}
        </Link>
        {site.appointmentUrl ? (
          <a className="floating-action floating-action-appointment" href={site.appointmentUrl} target="_blank" rel="noopener noreferrer" aria-label="Agenda tu cita">
            {actionContent('calendario', 'Agenda tu cita')}
          </a>
        ) : (
          <button type="button" className="floating-action floating-action-appointment" aria-label="Agenda tu cita" onClick={() => setNotice('El agendamiento de citas aún no está disponible.')}>
            {actionContent('calendario', 'Agenda tu cita')}
          </button>
        )}
      </nav>
      {notice && (
        <div className="floating-actions-notice" role="status">
          <span>{notice}</span>
          <button type="button" aria-label="Cerrar aviso" onClick={() => setNotice('')}>
            <Icon name="close" className="h-4 w-4" />
          </button>
        </div>
      )}
    </aside>
  );
}
