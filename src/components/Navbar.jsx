import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { site } from '../data/siteData';
import { navigation } from '../data/portal';
import Icon from './Icon';
import Logo3D from './Logo3D';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setExpanded(null);
        setOpen(false);
      }
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, []);

  const renderLinks = (links, mobile = false) => links.map((link) => {
    const active = link.to === '/' ? pathname === '/' : pathname === link.to || pathname.startsWith(`${link.to}/`) ||
      link.children?.some((child) => pathname === child.to);
    const id = `${mobile ? 'mobile' : 'desktop'}-${link.label.toLowerCase().replace(/[^a-z]+/g, '-')}`;
    const isExpanded = expanded === id;
    return (
      <div className="nav-item" key={link.to}>
        <div className="nav-item-heading">
          <Link to={link.to} onClick={() => { setOpen(false); setExpanded(null); }}
            className={`nav-link${active ? ' is-active' : ''}${link.contact ? ' nav-contact' : ''}`}
            aria-current={pathname === link.to ? 'page' : undefined}>
            {link.label}
          </Link>
          {link.children && (
            <button type="button" className="nav-dropdown-toggle" aria-label={`${isExpanded ? 'Cerrar' : 'Abrir'} menú ${link.label}`}
              aria-expanded={isExpanded} aria-controls={id} onClick={() => setExpanded(isExpanded ? null : id)}>
              <span aria-hidden="true">⌄</span>
            </button>
          )}
        </div>
        {link.children && isExpanded && (
          <ul id={id} className="nav-dropdown">
            {link.children.map((child) => (
              <li key={child.to}>
                <Link to={child.to} onClick={() => { setOpen(false); setExpanded(null); }} aria-current={pathname === child.to ? 'page' : undefined}>
                  {child.label}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  });

  return (
    <header className="site-header">
      <div className="nav-shell">
        <nav className="nav-side nav-left" aria-label="Navegación principal izquierda">{renderLinks(navigation.slice(0, 3))}</nav>
        <Link to="/" className="nav-logo" aria-label={`${site.name}: ir al inicio`} onClick={() => { setOpen(false); setExpanded(null); }}>
          <Logo3D />
        </Link>
        <nav className="nav-side nav-right" aria-label="Navegación principal derecha">{renderLinks(navigation.slice(3))}</nav>
        <button type="button" className="nav-toggle" aria-label={open ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={open}
          aria-controls="mobile-navigation" onClick={() => { setOpen(!open); setExpanded(null); }}>
          <Icon name={open ? 'close' : 'menu'} className="h-7 w-7" />
        </button>
      </div>
      {open && <nav id="mobile-navigation" className="mobile-nav" aria-label="Navegación móvil">{renderLinks(navigation, true)}</nav>}
    </header>
  );
}
