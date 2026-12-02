import { useEffect, useRef, useState } from 'react';
import { stats } from '../data/siteData';
import Icon from './Icon';

function Counter({ value, visible }) {
  const [progress, setProgress] = useState(0);
  const match = value.match(/^(\+?)(\d+)(%?)$/);

  useEffect(() => {
    if (!visible || !/^(\+?)(\d+)(%?)$/.test(value)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const frame = requestAnimationFrame(() => setProgress(1));
      return () => cancelAnimationFrame(frame);
    }
    let frame;
    let start;
    const tick = (time) => {
      if (start === undefined) start = time;
      const next = Math.min((time - start) / 1000, 1);
      setProgress(next);
      if (next < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [visible, value]);

  const display = match ? `${match[1]}${Math.round(Number(match[2]) * progress)}${match[3]}` : value;
  return <span aria-label={value}><span aria-hidden="true">{display}</span></span>;
}

export default function StatsBar() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      const frame = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(frame);
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.2 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="stats-section" aria-label="EDUTECN en cifras" ref={ref}>
      <div className="stats-inner">
        {stats.map((item) => (
          <div key={item.label} className="stat-item">
            <span className="stat-icon"><Icon name={item.icon} className="h-6 w-6" /></span>
            <div>
              <p className="stat-value"><Counter value={item.value} visible={visible} /></p>
              <p className="stat-label">{item.label}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="stats-note">Cifras de ejemplo, pendientes de confirmación institucional.</p>
    </section>
  );
}
