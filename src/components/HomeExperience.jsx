import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { programs } from '../data/siteData';

const differences = [
  { title: 'Formación práctica', description: 'Descubre una formación que conecta el aprendizaje con situaciones del mundo laboral.', image: programs[1].homeImage, to: '/programas' },
  { title: 'Convenios empresariales', description: 'Conoce la información institucional sobre nuestras relaciones con el sector empresarial.', image: programs[5].homeImage, to: '/institucion/convenios' },
  { title: 'Docentes especializados', description: 'Explora nuestra propuesta académica y el acompañamiento en tu proceso de formación.', image: programs[0].homeImage, to: '/institucion' },
  { title: 'Certificación laboral', description: 'Conoce los programas técnicos laborales y consulta sus características con admisiones.', image: programs[3].homeImage, to: '/programas' },
  { title: 'Acompañamiento académico', description: 'Encuentra orientación para dar el siguiente paso en tu formación.', image: programs[4].homeImage, to: '/contacto' },
  { title: 'Empleabilidad', description: 'Prepárate para desarrollar habilidades orientadas a los desafíos del mundo laboral.', image: programs[2].homeImage, to: '/programas' },
];

const resources = [
  { title: 'Admisiones', description: 'Da el primer paso hacia tu formación.', image: programs[0].homeImage, to: '/admisiones' },
  { title: 'Noticias y Eventos', description: 'Conoce la actualidad de nuestra comunidad.', image: programs[4].homeImage, to: '/noticias' },
  { title: 'Comunidad EDUTECN', description: 'Explora los espacios y recursos para ti.', image: programs[2].homeImage, to: '/comunidad' },
  { title: 'Convenios Empresariales', description: 'Conoce nuestra relación con el sector productivo.', image: programs[5].homeImage, to: '/institucion/convenios' },
];

export function ImpactBand() {
  const bandRef = useRef(null);
  useEffect(() => {
    const band = bandRef.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame;
    const update = () => {
      frame = undefined;
      const offset = motion.matches ? 0 : (band.getBoundingClientRect().top - window.innerHeight / 2) * 0.06;
      band.style.setProperty('--impact-parallax', `${Math.max(-30, Math.min(30, offset))}px`);
    };
    const onScroll = () => {
      if (frame === undefined) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    motion.addEventListener('change', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      motion.removeEventListener('change', onScroll);
      if (frame !== undefined) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="impact-band" ref={bandRef}>
      <img src={programs[5].homeImage} alt="" loading="lazy" />
      <div className="impact-content reveal">
        <span className="home-eyebrow">Educación que transforma</span>
        <h2>Transformamos oportunidades en proyectos de vida</h2>
        <p>Formamos talento preparado para los desafíos del mundo laboral.</p>
        <Link to="/institucion" className="impact-link">Conoce EDUTECN <span aria-hidden="true">→</span></Link>
      </div>
    </section>
  );
}

export function Differences() {
  const [selected, setSelected] = useState(0);
  const current = differences[selected];
  return (
    <section className="differences-section">
      <div className="experience-inner">
        <div className="reveal experience-heading">
          <span className="home-eyebrow">Una formación para avanzar</span>
          <h2>Lo que nos diferencia</h2>
          <p>Descubre los pilares de una educación pensada para tu futuro.</p>
        </div>
        <div className="differences-grid">
          <div className="differences-list" aria-label="Aspectos de nuestra formación">
            {differences.map((item, index) => (
              <button key={item.title} type="button" className={index === selected ? 'is-selected' : ''}
                aria-pressed={index === selected} onMouseEnter={() => setSelected(index)}
                onFocus={() => setSelected(index)} onPointerDown={(event) => {
                  if (event.pointerType === 'touch') setSelected(index);
                }}>
                <span className="difference-number">{String(index + 1).padStart(2, '0')}</span>
                <span>{item.title}</span><span className="difference-arrow" aria-hidden="true">↗</span>
              </button>
            ))}
          </div>
          <article className="difference-card" key={current.title}>
            <img src={current.image} alt="" loading="lazy" />
            <div className="difference-content">
              <span className="home-eyebrow">En EDUTECN</span>
              <h3>{current.title}</h3>
              <p>{current.description}</p>
              <Link to={current.to}>Conoce más <span aria-hidden="true">→</span></Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export function Connect() {
  return (
    <section className="connect-section">
      <div className="experience-inner">
        <div className="reveal experience-heading">
          <span className="home-eyebrow">Estamos contigo</span>
          <h2>Conecta con EDUTECN</h2>
          <p>Encuentra información, recursos y oportunidades para seguir creciendo.</p>
        </div>
        <div className="connect-grid">
          {resources.map((item) => (
            <Link to={item.to} className="connect-card" key={item.title}>
              <img src={item.image} alt="" loading="lazy" />
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span>Explorar <span aria-hidden="true">→</span></span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
