import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { programs } from '../data/siteData';
import Icon from './Icon';

const featuredSlugs = [
  'auxiliar-enfermeria',
  'electricidad-industrial',
  'sistemas',
  'auxiliar-contable-financiero',
  'auxiliar-administrativo',
  'talento-humano',
];
const tones = {
  'auxiliar-enfermeria': '#E0457B',
  'electricidad-industrial': '#F0A100',
  sistemas: '#1E5EFF',
  'auxiliar-contable-financiero': '#0E9AA7',
  'auxiliar-administrativo': '#7B3FC4',
  'talento-humano': '#D62828',
};
const AUTOPLAY_MS = 4000;

function getVisibleCount() {
  if (window.matchMedia('(max-width: 600px)').matches) return 1;
  if (window.matchMedia('(max-width: 900px)').matches) return 2;
  return 3;
}

export default function ProgramsCarousel() {
  const featuredPrograms = featuredSlugs.map((slug) => programs.find((program) => program.slug === slug))
    .filter(Boolean);
  const count = featuredPrograms.length;
  const [visible, setVisible] = useState(getVisibleCount);
  // pos puede salir de [0, count): al terminar la animación se normaliza sin transición (loop infinito).
  const [pos, setPos] = useState(0);
  const [instant, setInstant] = useState(false);
  const [paused, setPaused] = useState(false);
  const touchStart = useRef(null);

  // Con 3 tarjetas visibles se destaca la central; con menos, la primera.
  const activeOffset = visible === 3 ? 1 : 0;
  const mod = (value) => ((value % count) + count) % count;
  const activeIndex = mod(pos + activeOffset);

  useEffect(() => {
    const onResize = () => setVisible(getVisibleCount());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Cada cambio de posición (manual o automático) reinicia el temporizador.
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = setTimeout(() => setPos((value) => value + 1), AUTOPLAY_MS);
    return () => clearTimeout(timer);
  }, [pos, paused]);

  useEffect(() => {
    if (!instant) return undefined;
    let second;
    const first = requestAnimationFrame(() => { second = requestAnimationFrame(() => setInstant(false)); });
    return () => { cancelAnimationFrame(first); cancelAnimationFrame(second); };
  }, [instant]);

  const handleTransitionEnd = (event) => {
    if (event.target !== event.currentTarget || event.propertyName !== 'transform') return;
    if (pos < 0 || pos >= count) {
      setInstant(true);
      setPos(mod(pos));
    }
  };

  const goPrev = () => setPos(pos - 1);
  const goNext = () => setPos(pos + 1);
  const goTo = (dot) => {
    let delta = dot - activeIndex;
    if (delta > count / 2) delta -= count;
    if (delta < -count / 2) delta += count;
    setPos(pos + delta);
  };

  const handleTouchEnd = (event) => {
    if (touchStart.current === null) return;
    const delta = event.changedTouches[0].clientX - touchStart.current;
    touchStart.current = null;
    if (Math.abs(delta) > 50) (delta < 0 ? goNext : goPrev)();
  };

  // Tres copias consecutivas permiten avanzar o retroceder sin huecos.
  const loopedPrograms = [0, 1, 2].flatMap((copy) => featuredPrograms.map((program, programIndex) => ({
    program,
    copy,
    programIndex,
    globalIndex: copy * count + programIndex,
  })));
  return (
    <section id="portafolio" className="programs-home">
      <div className="mx-auto max-w-7xl px-6">
        <div className="programs-heading reveal">
          <span className="programs-eyebrow">Programas técnicos</span>
          <h2 className="programs-title mt-2">
            <span>Elige el <b>camino</b></span>
            <span>que quieres</span>
          </h2>
        </div>

        <div
          className="program-slider"
          role="region"
          aria-roledescription="carrusel"
          aria-label="Programas técnicos"
          style={{ '--visible': visible }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          onTouchStart={(event) => { touchStart.current = event.touches[0].clientX; }}
          onTouchEnd={handleTouchEnd}
        >
          <button type="button" className="program-arrow program-arrow-prev" onClick={goPrev} aria-label="Programa anterior">
            <Icon name="chevron-left" className="h-5 w-5" />
          </button>
          <div className="program-viewport">
            <div
              className={`program-track${instant ? ' is-instant' : ''}`}
              style={{ '--pos': pos, '--count': count }}
              onTransitionEnd={handleTransitionEnd}
            >
              {loopedPrograms.map(({ program, copy, programIndex, globalIndex }) => {
                const trackIndex = globalIndex - count;
                const isVisible = trackIndex >= pos && trackIndex < pos + visible;
                const isActive = isVisible && programIndex === activeIndex;
                return (
                  <article
                    key={`${copy}-${program.slug}`}
                    className={`program-card${isActive ? ' is-active' : ''}`}
                    style={{ '--tone': tones[program.slug] }}
                    aria-hidden={!isVisible}
                  >
                    <div className="program-card-image">
                      <img
                        src={program.programsHomeImage || program.homeImage}
                        alt=""
                        loading="lazy"
                      />
                    </div>
                    <span className="program-category">{program.category}</span>
                    <div className="program-card-content">
                      <h3>{program.title}</h3>
                      <Link to={`/programas/${program.slug}`} tabIndex={isVisible ? undefined : -1}>Conoce más</Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
          <button type="button" className="program-arrow program-arrow-next" onClick={goNext} aria-label="Programa siguiente">
            <Icon name="chevron-right" className="h-5 w-5" />
          </button>
        </div>

        <div className="program-dots" role="group" aria-label="Seleccionar posición del carrusel">
          {featuredPrograms.map((program, dot) => (
            <button
              key={program.slug}
              type="button"
              className={dot === activeIndex ? 'is-active' : ''}
              onClick={() => goTo(dot)}
              aria-label={`Ir a ${program.title}`}
              aria-current={dot === activeIndex}
            />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/programas"
            className="programs-all-link"
          >
            Ver todos los programas
            <Icon name="arrow-right" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
