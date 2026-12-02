import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FloatingContact from '../components/FloatingContact';
import FloatingActions from '../components/FloatingActions';
import Breadcrumbs from '../components/Breadcrumbs';
import WelcomePopup from '../components/WelcomePopup';

export default function MainLayout() {
  const { pathname, hash } = useLocation();

  // Permite navegar a una sección de Inicio también desde las demás rutas.
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    const frame = requestAnimationFrame(() => {
      document.getElementById(hash.slice(1))?.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      });
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash]);

  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    const elements = document.querySelectorAll('.reveal');
    elements.forEach((element) => {
      element.classList.add('reveal-ready');
      observer.observe(element);
    });
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <div className="relative flex min-h-screen flex-col">
      <Navbar key={pathname} />
      <main className="flex-1">
        <Breadcrumbs />
        <Outlet />
      </main>
      <Footer />
      <FloatingActions />
      <FloatingContact />
      <WelcomePopup />
    </div>
  );
}
