import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

const SESSION_KEY = 'edutecn-welcome-dismissed';
const HIDE_UNTIL_KEY = 'edutecn-welcome-hide-until';
const IMAGE = `${import.meta.env.BASE_URL}images/bienvenida-edutecn.png`;

function shouldShowWelcome() {
  try {
    return sessionStorage.getItem(SESSION_KEY) !== 'true' &&
      Number(localStorage.getItem(HIDE_UNTIL_KEY)) <= Date.now();
  } catch (error) {
    console.error('No se pudo consultar la preferencia del mensaje de bienvenida.', error);
    return true;
  }
}

export default function WelcomePopup() {
  const [visible, setVisible] = useState(shouldShowWelcome);
  const [closing, setClosing] = useState(false);
  const [hideToday, setHideToday] = useState(false);
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const timerRef = useRef(null);

  const dismiss = useCallback(() => {
    if (closing) return;
    try {
      sessionStorage.setItem(SESSION_KEY, 'true');
      if (hideToday) localStorage.setItem(HIDE_UNTIL_KEY, String(Date.now() + 24 * 60 * 60 * 1000));
    } catch (error) {
      console.error('No se pudo guardar la preferencia del mensaje de bienvenida.', error);
      window.alert('No fue posible guardar tu preferencia para el mensaje de bienvenida.');
    }
    setClosing(true);
    timerRef.current = window.setTimeout(() => setVisible(false), 350);
  }, [closing, hideToday]);

  useEffect(() => {
    if (!visible) return undefined;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
      window.clearTimeout(timerRef.current);
    };
  }, [visible]);

  useEffect(() => {
    if (!visible) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') dismiss();
      if (event.key !== 'Tab') return;
      const focusable = dialogRef.current?.querySelectorAll('a[href], button:not([disabled]), input:not([disabled])');
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [visible, dismiss]);

  if (!visible) return null;

  return (
    <div className={`welcome-backdrop${closing ? ' is-closing' : ''}`} onClick={(event) => {
      if (event.target === event.currentTarget) dismiss();
    }}>
      <div className="welcome-dialog" ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="welcome-title">
        <h2 id="welcome-title" className="sr-only">Bienvenido a EDUTECN</h2>
        <button ref={closeRef} type="button" className="welcome-close" aria-label="Cerrar bienvenida" onClick={dismiss}>×</button>
        <img src={IMAGE} alt="Inscripciones abiertas para el primer semestre de 2027. Tu futuro comienza hoy en EDUTECN." />
        <div className="welcome-footer">
          <label><input type="checkbox" checked={hideToday} onChange={(event) => setHideToday(event.target.checked)} /> No volver a mostrar hoy</label>
          <Link className="button-primary" to="/programas" onClick={dismiss}>Conoce nuestros programas <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </div>
  );
}
