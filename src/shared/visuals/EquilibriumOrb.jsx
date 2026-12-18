import { useEffect, useRef, useState } from 'react';
import './EquilibriumOrb.css';

const hasWindow = typeof window !== 'undefined';
const canMatch = (query) => hasWindow && typeof window.matchMedia === 'function' && window.matchMedia(query).matches;

function usePaused() {
  const [reducedMotion, setReducedMotion] = useState(() => canMatch('(prefers-reduced-motion: reduce)'));
  const [saveData, setSaveData] = useState(() => {
    if (typeof navigator === 'undefined') return false;
    const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    return Boolean(connection && connection.saveData);
  });
  const [inView, setInView] = useState(false);
  const [visible, setVisible] = useState(() => (typeof document === 'undefined' ? true : document.visibilityState === 'visible'));
  const ref = useRef(null);

  useEffect(() => {
    if (!hasWindow || typeof window.matchMedia !== 'function') return undefined;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event) => setReducedMotion(event.matches);
    if (motion.addEventListener) motion.addEventListener('change', onChange);
    else motion.addListener(onChange);
    return () => {
      if (motion.removeEventListener) motion.removeEventListener('change', onChange);
      else motion.removeListener(onChange);
    };
  }, []);

  useEffect(() => {
    if (typeof navigator === 'undefined') return undefined;
    const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (!connection || !connection.addEventListener) return undefined;
    const onChange = () => setSaveData(Boolean(connection.saveData));
    connection.addEventListener('change', onChange);
    return () => connection.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return undefined;
    const onVisibility = () => setVisible(document.visibilityState === 'visible');
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      const id = window.requestAnimationFrame(() => setInView(true));
      return () => window.cancelAnimationFrame(id);
    }
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.15 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return { ref, paused: reducedMotion || saveData || !inView || !visible };
}

export default function EquilibriumOrb() {
  const { ref, paused } = usePaused();
  return (
    <div ref={ref} className={`eq-orb${paused ? ' is-paused' : ''}`} aria-hidden="true">
      <div className="eq-orb__glow" />
      <div className="eq-orb__ring eq-orb__ring--outer" />
      <div className="eq-orb__ring eq-orb__ring--inner" />
      <div className="eq-orb__core">
        <span className="eq-orb__highlight" />
      </div>
    </div>
  );
}
