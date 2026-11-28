import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function canDeferVisual() {
  return typeof window !== 'undefined' && 'IntersectionObserver' in window;
}

function HeroVisual({ className = '' }) {
  const containerRef = useRef(null);
  const [reducedMotion, setReducedMotion] = useState(prefersReducedMotion);
  const [isActive, setIsActive] = useState(() => !canDeferVisual());
  const active = isActive || reducedMotion;

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncPreference = () => setReducedMotion(media.matches);

    if (media.addEventListener) {
      media.addEventListener('change', syncPreference);
      return () => media.removeEventListener('change', syncPreference);
    }

    media.addListener(syncPreference);
    return () => media.removeListener(syncPreference);
  }, []);

  useEffect(() => {
    if (reducedMotion || isActive) return undefined;

    const node = containerRef.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsActive(true);
          observer.disconnect();
        }
      },
      { rootMargin: '120px' },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [isActive, reducedMotion]);

  const handlePointerMove = (event) => {
    if (!active || reducedMotion) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const relativeX = (event.clientX - rect.left) / rect.width - 0.5;
    const relativeY = (event.clientY - rect.top) / rect.height - 0.5;
    event.currentTarget.style.setProperty('--tilt-x', `${(-relativeY * 12).toFixed(2)}deg`);
    event.currentTarget.style.setProperty('--tilt-y', `${(relativeX * 12).toFixed(2)}deg`);
  };

  const handlePointerLeave = (event) => {
    event.currentTarget.style.setProperty('--tilt-x', '0deg');
    event.currentTarget.style.setProperty('--tilt-y', '0deg');
  };

  return (
    <div
      ref={containerRef}
      className={`hero-visual ${active ? 'is-active' : ''} ${className}`.trim()}
      role="img"
      aria-label="Ilustración conceptual del equilibrio entre tecnología y acompañamiento humano"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="hero-visual__glow" />
      <div className="hero-visual__scene">
        <div className="hero-visual__float">
          <span className="hero-visual__ring hero-visual__ring--outer" />
          <span className="hero-visual__ring hero-visual__ring--inner" />
          <span className="hero-visual__spark hero-visual__spark--one" />
          <span className="hero-visual__spark hero-visual__spark--two" />
          <span className="hero-visual__orbit hero-visual__orbit--one">Presencial</span>
          <span className="hero-visual__orbit hero-visual__orbit--two">Virtual</span>
          <span className="hero-visual__orbit hero-visual__orbit--three">Acompañamiento</span>
          <div className="hero-visual__card">
            <span className="hero-visual__card-icon"><Icon name="brain" size={28} /></span>
            <strong className="hero-visual__card-title">EquilibrIA</strong>
            <span className="hero-visual__card-caption">Ciencia + humanidad</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HeroVisual;
