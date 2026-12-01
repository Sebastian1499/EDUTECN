import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon';

export default function Hero() {
  const [videoError, setVideoError] = useState(false);
  const heroRef = useRef(null);
  const mainVideoRef = useRef(null);
  const leftVideoRef = useRef(null);
  const rightVideoRef = useRef(null);
  const videoSrc = `${import.meta.env.BASE_URL}videos/hero-institucional.mp4`;

  // Mantiene las copias desenfocadas alineadas con el video principal.
  const syncVideos = () => {
    const main = mainVideoRef.current;
    if (!main) return;
    [leftVideoRef.current, rightVideoRef.current].forEach((video) => {
      if (video && video.readyState >= 1 && Math.abs(video.currentTime - main.currentTime) > 0.3) {
        video.currentTime = main.currentTime;
      }
    });
  };

  useEffect(() => {
    const hero = heroRef.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame;
    const updateParallax = () => {
      frame = undefined;
      const offset = motion.matches ? 0 : Math.min(Math.max(-hero.getBoundingClientRect().top, 0) * 0.06, 30);
      hero.style.setProperty('--hero-parallax', `${offset}px`);
    };
    const onScroll = () => {
      if (frame === undefined) frame = requestAnimationFrame(updateParallax);
    };
    updateParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    motion.addEventListener('change', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      motion.removeEventListener('change', onScroll);
      if (frame !== undefined) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section id="inicio" className="hero-section" ref={heroRef}>
      {/* El video central conserva la proporción; las copias rellenan los bordes. */}
      <div className="hero-media" aria-hidden="true">
        <video ref={leftVideoRef} className="hero-video-side hero-video-left" src={videoSrc} autoPlay muted loop playsInline preload="auto" onError={() => setVideoError(true)} />
        <video ref={rightVideoRef} className="hero-video-side hero-video-right" src={videoSrc} autoPlay muted loop playsInline preload="auto" onError={() => setVideoError(true)} />
        <video ref={mainVideoRef} className="hero-video-main" src={videoSrc} autoPlay muted loop playsInline preload="auto" onTimeUpdate={syncVideos} onSeeked={syncVideos} onError={() => setVideoError(true)} />
      </div>
      <div className="hero-overlay" aria-hidden="true" />
      <div className="hero-inner">
        <div className="hero-copy">
          <h1>Construye tu futuro con <span>EDUTECN</span></h1>
          <div className="hero-accent" />
          <p>Educación técnica para transformar tus oportunidades.</p>
          <div className="hero-actions">
            <Link to="/programas" className="button-primary">
              Conoce nuestros programas <Icon name="arrow-right" className="h-4 w-4" />
            </Link>
            <Link to="/inscripciones" className="button-outline">Inicia tu inscripción</Link>
          </div>
          {videoError && <p className="hero-video-error" role="alert">No se pudo cargar el video institucional.</p>}
        </div>
      </div>
    </section>
  );
}
