import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Badge from '../../shared/components/Badge';
import Button from '../../shared/components/Button';
import Card from '../../shared/components/Card';
import Icon from '../../shared/components/Icon';
import SectionHeading from '../../shared/components/SectionHeading';
import SiteFooter from '../../shared/components/SiteFooter';
import SiteHeader from '../../shared/components/SiteHeader';
import './LandingPage.css';

const HeroVisual = lazy(() => import('../../shared/components/HeroVisual'));

const NAV_ITEMS = [
  { id: 'servicios', label: 'Servicios', href: '#servicios' },
  { id: 'como-funciona', label: 'Cómo funciona', href: '#como-funciona' },
  { id: 'instituciones', label: 'Empresas y EPS', href: '#instituciones' },
  { id: 'confidencialidad', label: 'Seguridad', href: '#confidencialidad' },
];

const FOOTER_ACCESS = [
  { label: 'Ingresar', to: '/login' },
  { label: 'Crear cuenta', to: '/register' },
];

const SERVICES = [
  {
    icon: 'handshake',
    title: 'Atención híbrida',
    description: 'Una propuesta que combina encuentros presenciales y sesiones virtuales para acompañar desde donde estés.',
  },
  {
    icon: 'user',
    title: 'Elige a tu profesional',
    description: 'La idea es que el paciente elija y mantenga al profesional de su confianza desde el primer contacto.',
  },
  {
    icon: 'heartPulse',
    title: 'App y sitio web',
    description: 'Un espacio digital pensado para reunir la información, la agenda y la continuidad de la atención.',
  },
];

const STEPS = [
  {
    icon: 'brain',
    title: 'Conoce la propuesta',
    description: 'Explora cómo queremos acompañar tu proceso con calma, claridad y respeto por tus tiempos.',
  },
  {
    icon: 'user',
    title: 'Elige tu profesional',
    description: 'El objetivo es que puedas escoger quién te acompaña y conservar ese vínculo en el tiempo.',
  },
  {
    icon: 'calendarCheck',
    title: 'Da continuidad',
    description: 'Pensamos en una experiencia que facilite la agenda y el seguimiento de tus sesiones.',
  },
];

const INSTITUTIONS = [
  {
    icon: 'briefcase',
    title: 'Empresas',
    description: 'Proponemos planes corporativos y reportes de impacto, sujetos a lo que acordemos con cada organización.',
  },
  {
    icon: 'heartPulse',
    title: 'EPS',
    description: 'Queremos facilitar remisiones estructuradas y una comunicación clara con las entidades.',
  },
  {
    icon: 'school',
    title: 'Colegios',
    description: 'Buscamos acompañar procesos de bienestar con acuerdos definidos junto a cada institución.',
  },
];

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function canDeferVisual() {
  return typeof window !== 'undefined' && 'IntersectionObserver' in window;
}

function HeroVisualFallback() {
  return (
    <div
      className="hero-visual-fallback"
      role="img"
      aria-label="Ilustración estática del equilibrio entre tecnología y acompañamiento humano"
    >
      <span className="hero-visual-fallback__halo" />
      <span className="hero-visual-fallback__panel">
        <Icon name="brain" size={30} />
        <strong>EquilibrIA</strong>
        <small>Ciencia + humanidad</small>
      </span>
    </div>
  );
}

function LandingPage() {
  const visualRef = useRef(null);
  const [reducedMotion] = useState(prefersReducedMotion);
  const [showVisual, setShowVisual] = useState(() => !canDeferVisual());
  const [activeSection, setActiveSection] = useState('');
  const [showBackToTop, setShowBackToTop] = useState(
    () => typeof window !== 'undefined' && window.scrollY > 400,
  );

  useEffect(() => {
    if (reducedMotion || showVisual) return undefined;

    const node = visualRef.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShowVisual(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px' },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [reducedMotion, showVisual]);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (sections.length === 0 || !('IntersectionObserver' in window)) return undefined;

    const visible = new Map();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visible.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        });

        const candidate = sections
          .filter((section) => visible.get(section.id) > 0)
          .sort((first, second) => visible.get(second.id) - visible.get(first.id))[0];

        if (candidate) setActiveSection(candidate.id);
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: [0, 0.25, 0.5, 1] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => setShowBackToTop(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (href) => {
    const id = href?.replace('#', '');
    const target = id ? document.getElementById(id) : null;
    if (!target) return;

    if (window.history?.pushState) window.history.pushState(null, '', href);
    target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    target.focus({ preventScroll: true });
  };

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    document.getElementById('inicio')?.focus({ preventScroll: true });
  };

  return (
    <div className="landing">
      <SiteHeader
        navItems={NAV_ITEMS}
        activeId={activeSection}
        onNavigate={handleNavigate}
        actions={(
          <>
            <Button as={Link} to="/login" variant="secondary" size="sm">
              Ingresar
            </Button>
            <Button as={Link} to="/register" size="sm">
              Crear cuenta
            </Button>
          </>
        )}
      />

      <aside className="crisis-banner" aria-label="Atención en caso de crisis">
        <Icon name="heartPulse" size={18} />
        <span>
          <strong>Si estás en crisis:</strong> línea de emergencia{' '}
          <b>por confirmar con el cliente</b>.
        </span>
      </aside>

      <main id="contenido" tabIndex={-1}>
        <section className="landing-hero" id="inicio" aria-labelledby="hero-title" tabIndex={-1}>
          <div className="landing-hero__content">
            <span className="landing-eyebrow">Salud mental con ciencia y humanidad</span>
            <h1 id="hero-title">
              Un espacio para sentirte mejor, <span>a tu propio ritmo</span>
            </h1>
            <p className="landing-lead">
              EquilibrIA es una plataforma híbrida de atención psicológica para Colombia y
              Latinoamérica. Queremos acercarte a un acompañamiento ético, accesible y continuo.
            </p>
            <div className="landing-hero__actions">
              <Button as={Link} to="/register" size="lg">Comenzar el recorrido</Button>
              <Button as="a" href="#servicios" variant="ghost" size="lg" onClick={(event) => {
                event.preventDefault();
                handleNavigate('#servicios');
              }}>
                Ver servicios
              </Button>
            </div>
            <p className="landing-hero__note">
              El sitio está en construcción: las funciones de agenda y videollamada se presentan como propuesta.
            </p>
          </div>

          <div className="landing-hero__visual" ref={visualRef}>
            {showVisual && !reducedMotion ? (
              <Suspense fallback={<HeroVisualFallback />}>
                <HeroVisual />
              </Suspense>
            ) : (
              <HeroVisualFallback />
            )}
          </div>
        </section>

        <section className="landing-section" id="servicios" aria-labelledby="servicios-title" tabIndex={-1}>
          <SectionHeading
            id="servicios-title"
            eyebrow="Propuesta de valor"
            title="Un acompañamiento que se adapta a tu vida"
            description="Tres ideas centrales guían la experiencia: cercanía, continuidad y elección informada."
            align="center"
          />
          <div className="landing-grid">
            {SERVICES.map((service) => (
              <Card as="article" tone="soft" interactive key={service.title}>
                <span className="landing-card-icon"><Icon name={service.icon} size={26} /></span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </Card>
            ))}
          </div>
        </section>

        <section className="landing-section landing-section--mist" id="como-funciona" aria-labelledby="pasos-title" tabIndex={-1}>
          <SectionHeading
            id="pasos-title"
            eyebrow="Cómo funciona"
            title="Un recorrido sencillo y respetuoso"
            description="Así queremos que se sienta el proceso de inicio, desde el primer acercamiento."
          />
          <ol className="landing-steps">
            {STEPS.map((step, index) => (
              <li key={step.title}>
                <Card as="div" tone="default" interactive>
                  <span className="landing-step-number" aria-hidden="true">{index + 1}</span>
                  <span className="landing-card-icon"><Icon name={step.icon} size={24} /></span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </Card>
              </li>
            ))}
          </ol>
        </section>

        <section className="landing-section" id="instituciones" aria-labelledby="instituciones-title" tabIndex={-1}>
          <SectionHeading
            id="instituciones-title"
            eyebrow="Alianzas"
            title="Empresas, EPS y colegios"
            description="Proponemos trabajo conjunto con remisiones estructuradas y reportes de impacto, siempre por definir con cada aliado."
            align="center"
          />
          <div className="landing-grid">
            {INSTITUTIONS.map((item) => (
              <Card as="article" tone="default" interactive key={item.title}>
                <span className="landing-card-icon"><Icon name={item.icon} size={26} /></span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </Card>
            ))}
          </div>

          <figure className="media-placeholder">
            <Badge tone="example" icon="alert">Pendiente</Badge>
            <figcaption>
              Espacio reservado para imágenes reales de la app y el sitio, por confirmar con el cliente.
            </figcaption>
          </figure>
        </section>

        <section className="landing-section landing-section--privacy" id="confidencialidad" aria-labelledby="privacidad-title" tabIndex={-1}>
          <Card tone="navy" className="landing-privacy">
            <span className="landing-privacy__icon"><Icon name="shield" size={30} /></span>
            <SectionHeading
              id="privacidad-title"
              eyebrow="Seguridad y confidencialidad"
              title="Tu información merece cuidado"
              description="Nuestro compromiso es proteger la información del paciente y avanzar hacia el cifrado, la trazabilidad y el cumplimiento legal. Estas medidas se confirman con el cliente y la asesoría legal antes de presentarse como disponibles."
              align="center"
            />
            <div className="landing-privacy__signals">
              <span><Icon name="check" size={18} /> Enfoque confidencial</span>
              <span><Icon name="check" size={18} /> Datos de ejemplo en el prototipo</span>
            </div>
          </Card>
        </section>
      </main>

      {showBackToTop && (
        <button type="button" className="back-to-top" onClick={handleBackToTop}>
          <Icon name="arrowUp" size={18} />
          Volver arriba
        </button>
      )}

      <SiteFooter
        navItems={NAV_ITEMS}
        accessItems={FOOTER_ACCESS}
        emergencyLine="por confirmar con el cliente"
        onNavigate={handleNavigate}
      />
    </div>
  );
}

export default LandingPage;
