import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { programs } from '../data/siteData';

const programImage = (slug) =>
  programs.find((program) => program.slug === slug)?.homeImage || programs[0]?.homeImage;

const differences = [
  { title: 'Formación práctica', description: 'Descubre una formación que conecta el aprendizaje con situaciones del mundo laboral.', image: programImage('analisis-desarrollo-software'), to: '/programas' },
  { title: 'Convenios empresariales', description: 'Conoce la información institucional sobre nuestras relaciones con el sector empresarial.', image: programImage('procesos-administrativos'), to: '/institucion/convenios' },
  { title: 'Docentes especializados', description: 'Explora nuestra propuesta académica y el acompañamiento en tu proceso de formación.', image: programImage('seguridad-ocupacional'), to: '/institucion' },
  { title: 'Certificación laboral', description: 'Conoce los programas técnicos laborales y consulta sus características con admisiones.', image: programImage('procesos-administrativos'), to: '/programas' },
  { title: 'Acompañamiento académico', description: 'Encuentra orientación para dar el siguiente paso en tu formación.', image: programImage('cuidado-mascotas-clinica-veterinaria'), to: '/contacto' },
  { title: 'Empleabilidad', description: 'Prepárate para desarrollar habilidades orientadas a los desafíos del mundo laboral.', image: programImage('cuidado-mascotas-clinica-veterinaria'), to: '/programas' },
];

const resources = [
  { title: 'Admisiones', description: 'Da el primer paso hacia tu formación.', image: programImage('seguridad-ocupacional'), to: '/admisiones' },
  { title: 'Noticias y Eventos', description: 'Conoce la actualidad de nuestra comunidad.', image: programImage('procesos-administrativos'), to: '/noticias' },
  { title: 'Comunidad EDUTECN', description: 'Explora los espacios y recursos para ti.', image: programImage('cuidado-mascotas-clinica-veterinaria'), to: '/comunidad' },
  { title: 'Convenios Empresariales', description: 'Conoce nuestra relación con el sector productivo.', image: programImage('analisis-desarrollo-software'), to: '/institucion/convenios' },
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
      <img src={programImage('procesos-administrativos')} alt="" loading="lazy" />
      <span className="impact-word" aria-hidden="true">GRADÚATE</span>
      <svg className="impact-mark" viewBox="0 0 200 200" aria-hidden="true" focusable="false">
        <g fill="none" stroke="#fff" strokeWidth="2">
          <polygon points="100,6 150,18 188,56 194,100 182,146 144,184 100,194 56,184 18,146 6,100 12,56 50,18" />
          <polygon points="100,34 134,44 160,70 168,100 158,132 130,158 100,166 70,158 42,132 32,100 40,70 66,44" />
          <path d="M100 6V34M188 56l-28 14M182 146l-24-14M100 194v-28M18 146l24-14M12 56l28 14" />
        </g>
        <text x="100" y="124" textAnchor="middle" fontFamily="Georgia, serif" fontSize="72" fontWeight="700" fill="#fff">T</text>
      </svg>
      <div className="impact-content reveal">
        <span className="impact-eyebrow">Bachillerato para jóvenes y adultos</span>
        <h2>
          <span>¿No terminaste tu</span>
          <strong>Bachillerato?</strong>
        </h2>
        <Link to="/inscripciones-bachillerato" className="impact-cta">
          Finaliza tu bachillerato <span aria-hidden="true">→</span>
        </Link>
        <p className="impact-note">Inscripciones abiertas para jóvenes y adultos.</p>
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
