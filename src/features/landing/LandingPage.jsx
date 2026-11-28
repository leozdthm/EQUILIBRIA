import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../../shared/assets/logo.jpeg';
import './LandingPage.css';

const SERVICES = [
  {
    icon: '🧠',
    title: 'Terapia individual',
    description: 'Sesiones personalizadas para ansiedad, estrés, autoestima y bienestar emocional.',
  },
  {
    icon: '💑',
    title: 'Terapia de pareja',
    description: 'Espacios de comunicación asistida para fortalecer la relación y resolver conflictos.',
  },
  {
    icon: '🌙',
    title: 'Manejo del estrés',
    description: 'Herramientas prácticas de respiración, mindfulness y regulación emocional.',
  },
  {
    icon: '💻',
    title: 'Sesiones virtuales',
    description: 'Consultas 100% online, seguras y flexibles, desde cualquier lugar.',
  },
];

const STATS = [
  { value: '+8', label: 'años de experiencia' },
  { value: '+500', label: 'pacientes acompañados' },
  { value: '4.9/5', label: 'satisfacción promedio' },
  { value: '24h', label: 'tiempo de respuesta' },
];

const TESTIMONIALS = [
  {
    name: 'Carlos R.',
    quote: 'Encontré un espacio seguro para hablar de lo que me pasaba. El proceso con la Dra. Luisa cambió mi forma de ver la ansiedad.',
  },
  {
    name: 'Elena G.',
    quote: 'Las sesiones virtuales se adaptan perfectamente a mi rutina. Profesionalismo y calidez en cada consulta.',
  },
  {
    name: 'Marcos F.',
    quote: 'Después de 20 sesiones cerré un ciclo importante en mi vida. Recomiendo Equilibria sin dudarlo.',
  },
];

function LandingPage() {
  return (
    <div className="landing">
      {/* --- NAVBAR --- */}
      <header className="landing-nav">
        <div className="landing-nav-brand">
          <img src={logo} alt="Equilibria logo" />
          <span>Equilibria</span>
        </div>
        <nav className="landing-nav-links">
          <a href="#servicios">Servicios</a>
          <a href="#sobre-mi">Sobre la psicóloga</a>
          <a href="#testimonios">Testimonios</a>
        </nav>
        <div className="landing-nav-actions">
          <Link to="/login" className="ghost-button">Iniciar sesión</Link>
          <Link to="/register" className="primary-button">Comenzar ahora</Link>
        </div>
      </header>

      {/* --- HERO --- */}
      <section className="landing-hero">
        <div className="hero-orb hero-orb-1" />
        <div className="hero-orb hero-orb-2" />

        <div className="landing-hero-content">
          <span className="landing-eyebrow">Salud mental profesional, en línea</span>
          <h1>
            Acompañamiento psicológico <span className="text-gradient">a tu propio ritmo</span>
          </h1>
          <p className="landing-lead">
            Equilibria conecta pacientes con la Dra. Luisa Pérez, psicóloga clínica especializada
            en ansiedad, terapia de pareja y bienestar emocional. Agenda tu sesión, revisa tu progreso
            y conéctate por videollamada, todo desde un solo lugar.
          </p>
          <div className="landing-hero-actions">
            <Link to="/register" className="primary-button hero-cta">Agenda tu primera sesión</Link>
            <a href="#sobre-mi" className="ghost-button">Conoce a la psicóloga</a>
          </div>

          <div className="landing-stats">
            {STATS.map((stat) => (
              <div key={stat.label} className="landing-stat">
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="landing-hero-card">
          <img src={logo} alt="Dra. Luisa Pérez" />
          <div className="landing-hero-card-body">
            <h3>Dra. Luisa Pérez</h3>
            <p>Psicóloga clínica • Cédula Prof. 12345678</p>
            <span className="pill-tag">● Disponible esta semana</span>
          </div>
        </div>
      </section>

      {/* --- SERVICIOS --- */}
      <section id="servicios" className="landing-section">
        <div className="landing-section-header">
          <span className="landing-eyebrow">Servicios</span>
          <h2>Un acompañamiento hecho para ti</h2>
          <p>Modalidades de atención diseñadas para adaptarse a tu vida y tus necesidades.</p>
        </div>

        <div className="landing-services-grid">
          {SERVICES.map((service) => (
            <div key={service.title} className="landing-service-card">
              <div className="landing-service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* --- SOBRE LA PSICÓLOGA --- */}
      <section id="sobre-mi" className="landing-about">
        <div className="landing-about-media">
          <img src={logo} alt="Dra. Luisa Pérez" />
        </div>
        <div className="landing-about-content">
          <span className="landing-eyebrow">Sobre la psicóloga</span>
          <h2>Dra. Luisa Pérez</h2>
          <p>
            Psicóloga clínica con más de 8 años de experiencia acompañando procesos de ansiedad,
            depresión, duelo y terapia de pareja. Su enfoque combina terapia cognitivo-conductual
            con herramientas de mindfulness, creando un espacio cálido, confidencial y sin juicios.
          </p>
          <ul className="landing-about-list">
            <li>✔ Especialista en ansiedad y manejo del estrés</li>
            <li>✔ Certificación en terapia cognitivo-conductual (TCC)</li>
            <li>✔ Modalidad presencial y 100% virtual</li>
            <li>✔ Atención confidencial y personalizada</li>
          </ul>
          <Link to="/register" className="primary-button">Reservar una consulta</Link>
        </div>
      </section>

      {/* --- TESTIMONIOS --- */}
      <section id="testimonios" className="landing-section">
        <div className="landing-section-header">
          <span className="landing-eyebrow">Testimonios</span>
          <h2>Historias de quienes ya dieron el paso</h2>
        </div>

        <div className="landing-testimonials-grid">
          {TESTIMONIALS.map((testimonial) => (
            <div key={testimonial.name} className="landing-testimonial-card">
              <p>“{testimonial.quote}”</p>
              <span>{testimonial.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* --- CTA FINAL --- */}
      <section className="landing-cta">
        <h2>Da el primer paso hacia tu bienestar</h2>
        <p>Crea tu cuenta gratis y agenda tu primera sesión en minutos.</p>
        <Link to="/register" className="primary-button hero-cta">Crear cuenta gratis</Link>
      </section>

      <footer className="landing-footer">
        © 2026 Equilibria Salud Mental. Desarrollado por Oscar Nova. En caso de emergencia llamar al 911.
      </footer>
    </div>
  );
}

export default LandingPage;
