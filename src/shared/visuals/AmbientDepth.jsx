import { useEffect, useRef, useState } from 'react';
import './ambient-depth.css';

// Regla del componente: solo se monta en slots reservados, nunca detrás de texto ni de datos.

const LINKS = [
  [160, 160, 62, 82],
  [160, 160, 116, 56],
  [160, 160, 224, 74],
  [160, 160, 264, 138],
  [160, 160, 238, 232],
  [160, 160, 160, 268],
  [160, 160, 78, 230],
  [160, 160, 44, 158],
  [62, 82, 116, 56],
  [224, 74, 264, 138],
  [238, 232, 160, 268],
  [78, 230, 44, 158],
];

const NODES = [
  [160, 160, 7],
  [62, 82, 4],
  [116, 56, 3],
  [224, 74, 5],
  [264, 138, 3],
  [238, 232, 4],
  [160, 268, 5],
  [78, 230, 3],
  [44, 158, 4],
];

function prefersReducedMotion() {
  return typeof window !== 'undefined'
    && typeof window.matchMedia === 'function'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function prefersLessData() {
  return typeof navigator !== 'undefined' && Boolean(navigator.connection?.saveData);
}

function pageIsVisible() {
  return typeof document === 'undefined' || document.visibilityState === 'visible';
}

function canObserve() {
  return typeof window !== 'undefined' && 'IntersectionObserver' in window;
}

function AmbientDepth({ variant = 'login', className = '' }) {
  const rootRef = useRef(null);
  const frameRef = useRef(0);
  const pointerRef = useRef(null);
  const [inView, setInView] = useState(() => !canObserve());
  const [pageVisible, setPageVisible] = useState(pageIsVisible);
  const [reducedMotion, setReducedMotion] = useState(prefersReducedMotion);
  const [lessData, setLessData] = useState(prefersLessData);

  const active = inView && pageVisible && !reducedMotion && !lessData;

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return undefined;

    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(media.matches);

    if (typeof media.addEventListener === 'function') {
      media.addEventListener('change', sync);
      return () => media.removeEventListener('change', sync);
    }

    media.addListener(sync);
    return () => media.removeListener(sync);
  }, []);

  useEffect(() => {
    const sync = () => setPageVisible(document.visibilityState === 'visible');
    document.addEventListener('visibilitychange', sync);
    return () => document.removeEventListener('visibilitychange', sync);
  }, []);

  useEffect(() => {
    const connection = navigator.connection;
    if (!connection || typeof connection.addEventListener !== 'function') return undefined;

    const sync = () => setLessData(Boolean(connection.saveData));
    connection.addEventListener('change', sync);
    return () => connection.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (!canObserve() || !rootRef.current) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: '80px' },
    );
    observer.observe(rootRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const reset = () => {
      root.style.setProperty('--depth-tilt-x', '0deg');
      root.style.setProperty('--depth-tilt-y', '0deg');
    };

    if (!active) {
      reset();
      return undefined;
    }

    const applyPointer = () => {
      frameRef.current = 0;
      const point = pointerRef.current;
      if (!point) return;

      const rect = root.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const relativeX = (point.x - rect.left) / rect.width - 0.5;
      const relativeY = (point.y - rect.top) / rect.height - 0.5;
      const inside = Math.abs(relativeX) <= 0.5 && Math.abs(relativeY) <= 0.5;

      if (!inside) {
        reset();
        return;
      }

      root.style.setProperty('--depth-tilt-x', `${(-relativeY * 6).toFixed(2)}deg`);
      root.style.setProperty('--depth-tilt-y', `${(relativeX * 6).toFixed(2)}deg`);
    };

    const onPointerMove = (event) => {
      if (event.pointerType !== 'mouse') return;
      pointerRef.current = { x: event.clientX, y: event.clientY };
      if (frameRef.current) return;
      frameRef.current = window.requestAnimationFrame(applyPointer);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      if (frameRef.current) window.cancelAnimationFrame(frameRef.current);
      frameRef.current = 0;
      reset();
    };
  }, [active]);

  return (
    <div
      ref={rootRef}
      className={`ambient-depth ambient-depth--${variant} ${active ? 'is-active' : ''} ${className}`.trim()}
      aria-hidden="true"
    >
      <span className="ambient-depth__glow" />
      <div className="ambient-depth__tilt">
        <div className="ambient-depth__scene">
          <svg className="ambient-depth__web" viewBox="0 0 320 320" focusable="false" aria-hidden="true">
            <g className="ambient-depth__links">
              {LINKS.map(([x1, y1, x2, y2], index) => (
                <line key={index} x1={x1} y1={y1} x2={x2} y2={y2} />
              ))}
            </g>
            <g className="ambient-depth__nodes">
              {NODES.map(([cx, cy, radius], index) => (
                <circle key={index} cx={cx} cy={cy} r={radius} />
              ))}
            </g>
          </svg>
          <span className="ambient-depth__ring ambient-depth__ring--outer" />
          <span className="ambient-depth__ring ambient-depth__ring--inner" />
          <span className="ambient-depth__core" />
          <span className="ambient-depth__spark ambient-depth__spark--one" />
          <span className="ambient-depth__spark ambient-depth__spark--two" />
        </div>
      </div>
    </div>
  );
}

export default AmbientDepth;
