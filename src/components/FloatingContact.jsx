import { Link, useLocation } from 'react-router-dom';
import Icon from './Icon';

export default function FloatingContact() {
  const { pathname } = useLocation();
  if (pathname.replace(/\/+$/, '').endsWith('/contacto')) return null;

  return (
    <Link
      to="/contacto"
      aria-label="Contáctanos"
      className="floating-contact group fixed bottom-5 right-5 z-50 flex items-center rounded-full bg-gradient-to-r from-primary to-teal p-4 text-white shadow-xl shadow-primary/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/40 sm:bottom-8 sm:right-8"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 animate-ping rounded-full bg-primary/40 [animation-duration:2.5s]"
      />
      <Icon name="mail" className="h-6 w-6 shrink-0" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold opacity-0 transition-all duration-300 group-hover:ml-2 group-hover:max-w-[9rem] group-hover:opacity-100 group-focus-visible:ml-2 group-focus-visible:max-w-[9rem] group-focus-visible:opacity-100">
        Contáctanos
      </span>
    </Link>
  );
}
