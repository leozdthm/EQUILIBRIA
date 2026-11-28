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
  { label: 'Servicios', href: '#servicios' },
  { label: 'Cómo funciona', href: '#como-funciona' },
  { label: 'Instituciones', href: '#instituciones' },
  { label: 'Confidencialidad', href: '#confidencialidad' },
];

const FOOTER_LINKS = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Cómo funciona', href: '#como-funciona' },
  { label: 'Instituciones', href: '#instituciones' },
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

  return (
    <div className="landing" id="inicio">
      <SiteHeader
        navItems={NAV_ITEMS}
        action={(
          <Button as={Link} to="/login" variant="secondary" size="sm">
            Iniciar sesión
          </Button>
        )}
      />

      <aside className="crisis-banner" aria-label="Atención en caso de crisis">
        <Icon name="heartPulse" size={18} />
        <span>
          <strong>Si estás en crisis:</strong> línea de emergencia{' '}
          <b>por confirmar con el cliente</b>.
        </span>
      </aside>

      <main>
        <section className="landing-hero" aria-labelledby="hero-title">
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
              <Button as="a" href="#servicios" variant="ghost" size="lg">Ver servicios</Button>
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

        <section className="landing-section" id="servicios" aria-labelledby="servicios-title">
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

        <section className="landing-section landing-section--mist" id="como-funciona" aria-labelledby="pasos-title">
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

        <section className="landing-section" id="instituciones" aria-labelledby="instituciones-title">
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

        <section className="landing-section landing-section--privacy" id="confidencialidad" aria-labelledby="privacidad-title">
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

      <SiteFooter
        emergencyLine="por confirmar con el cliente"
        links={FOOTER_LINKS}
      />
    </div>
  );
}

export default LandingPage;
