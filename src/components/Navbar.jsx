import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { site } from '../data/siteData';
import Icon from './Icon';
import Logo3D from './Logo3D';

const leftLinks = [
  { label: 'Inicio', to: '/#inicio', section: 'inicio' },
  { label: 'Nosotros', to: '/institucion' },
  { label: 'Servicios', to: '/#servicios', section: 'servicios' },
  { label: 'Admisiones', to: '/inscripciones' },
];

const rightLinks = [
  { label: 'Comunidad', to: '/#comunidad', section: 'comunidad' },
  { label: 'Noticias y Eventos', to: '/blog' },
  { label: 'Cursos', to: '/programas' },
  { label: 'Portafolio', to: '/#portafolio', section: 'portafolio' },
  { label: 'Contacto', to: '/contacto', contact: true },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');
  const { pathname, hash } = useLocation();

  // Observa las secciones existentes sin alterar sus rutas ni su contenido.
  useEffect(() => {
    if (pathname !== '/' || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-20% 0px -65% 0px' },
    );
    ['inicio', 'servicios', 'portafolio', 'comunidad'].forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, [pathname]);

  const scrollToSection = (section) => {
    setOpen(false);
    if (section && pathname === '/' && hash === `#${section}`) {
      document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const renderLinks = (links) =>
    links.map((link) => {
      const active = link.section
        ? pathname === '/' && activeSection === link.section
        : pathname === link.to;
      return (
        <Link
          key={link.label}
          to={link.to}
          onClick={() => scrollToSection(link.section)}
          className={`nav-link${active ? ' is-active' : ''}${link.contact ? ' nav-contact' : ''}`}
          aria-current={active ? (link.section ? 'location' : 'page') : undefined}
        >
          {link.label}
        </Link>
      );
    });

  return (
    <header className="site-header">
      <div className="nav-shell">
        <nav className="nav-side nav-left" aria-label="Navegación principal izquierda">
          {renderLinks(leftLinks)}
        </nav>
        <Link
          to="/#inicio"
          className="nav-logo"
          aria-label={`${site.name}: ir al inicio`}
          onClick={() => {
            setOpen(false);
            if (pathname === '/') {
              document.getElementById('inicio')?.scrollIntoView({ behavior: 'smooth' });
            }
          }}
        >
          <Logo3D />
        </Link>
        <nav className="nav-side nav-right" aria-label="Navegación principal derecha">
          {renderLinks(rightLinks)}
        </nav>
        <button
          type="button"
          className="nav-toggle"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          <Icon name={open ? 'close' : 'menu'} className="h-7 w-7" />
        </button>
      </div>
      {open && (
        <nav id="mobile-navigation" className="mobile-nav" aria-label="Navegación móvil">
          {renderLinks([...leftLinks, ...rightLinks])}
        </nav>
      )}
    </header>
  );
}
