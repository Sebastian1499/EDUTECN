import { useEffect, useId, useRef, useState } from 'react';
import Icon from './Icon';

export default function ProgramCurriculumCarousel({ subjects }) {
  const trackRef = useRef(null);
  const trackId = useId();
  const [positions, setPositions] = useState([]);
  const [active, setActive] = useState(0);
  const groups = [];
  for (let index = 0; index < subjects.length; index += 2) {
    groups.push(subjects.slice(index, index + 2));
  }

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    const updatePositions = () => {
      const max = Math.max(0, track.scrollWidth - track.clientWidth);
      const left = track.getBoundingClientRect().left;
      const next = Array.from(track.children)
        .map((item) => Math.round(Math.min(max, item.getBoundingClientRect().left - left + track.scrollLeft)))
        .filter((position, index, all) => index === 0 || position - all[index - 1] > 1);
      setPositions(next);
      setActive(next.reduce((closest, position, index) => (
        Math.abs(position - track.scrollLeft) < Math.abs(next[closest] - track.scrollLeft) ? index : closest
      ), 0));
    };

    updatePositions();
    const observer = new ResizeObserver(updatePositions);
    observer.observe(track);
    return () => observer.disconnect();
  }, [subjects]);

  const goTo = (index) => {
    const track = trackRef.current;
    if (!track || !positions.length) return;
    const target = Math.max(0, Math.min(index, positions.length - 1));
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollTo({ left: positions[target], behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  const updateActive = () => {
    const track = trackRef.current;
    if (!track || !positions.length) return;
    setActive(positions.reduce((closest, position, index) => (
      Math.abs(position - track.scrollLeft) < Math.abs(positions[closest] - track.scrollLeft) ? index : closest
    ), 0));
  };

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      goTo(active + (event.key === 'ArrowRight' ? 1 : -1));
    }
  };

  return (
    <div className="academic-carousel">
      <div className="academic-carousel__controls">
        <button type="button" aria-label="Ver asignaturas anteriores" aria-controls={trackId} disabled={active === 0} onClick={() => goTo(active - 1)}>
          <Icon name="chevron-left" />
        </button>
        <button type="button" aria-label="Ver siguientes asignaturas" aria-controls={trackId} disabled={active >= positions.length - 1} onClick={() => goTo(active + 1)}>
          <Icon name="chevron-right" />
        </button>
      </div>
      <div
        id={trackId}
        ref={trackRef}
        className="academic-carousel__track"
        role="region"
        aria-label="Asignaturas del plan de estudios; use las flechas del teclado para desplazarse"
        tabIndex={0}
        onScroll={updateActive}
        onKeyDown={handleKeyDown}
      >
        {groups.map((group, index) => (
          <article className="academic-subject-group" key={group[0].name}>
            <h3>Asignaturas {index * 2 + 1}–{index * 2 + group.length}</h3>
            <ul>
              {group.map((subject) => (
                <li key={subject.name}>
                  <Icon name="certificado" />
                  <div>
                    <span>{subject.name}</span>
                    <small>{subject.credits} {subject.credits === 1 ? 'crédito' : 'créditos'}{subject.hours != null && ` · ${subject.hours} horas`}</small>
                  </div>
                </li>
              ))}
            </ul>
            <p>Créditos por asignatura</p>
          </article>
        ))}
      </div>
      {positions.length > 1 && (
        <div className="academic-carousel__dots" aria-label="Posiciones del carrusel">
          {positions.map((position, index) => (
            <button
              type="button"
              key={position}
              aria-label={`Ir a la posición ${index + 1} de ${positions.length}`}
              aria-controls={trackId}
              aria-current={index === active ? 'true' : undefined}
              onClick={() => goTo(index)}
            />
          ))}
        </div>
      )}
      <p className="sr-only" aria-live="polite">Posición {active + 1} de {positions.length}</p>
    </div>
  );
}
