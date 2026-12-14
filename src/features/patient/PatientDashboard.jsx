import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import Badge from '../../shared/components/Badge';
import Button from '../../shared/components/Button';
import Card from '../../shared/components/Card';
import Field from '../../shared/components/Field';
import Icon from '../../shared/components/Icon';
import logo from '../../shared/assets/logo.jpeg';
import { useAuth } from '../auth/useAuth';

const AmbientDepth = lazy(() => import('../../shared/visuals/AmbientDepth'));

const TABS = [
  { id: 'summary', label: 'Resumen', icon: 'dashboard' },
  { id: 'request', label: 'Solicitar cita', icon: 'calendar' },
  { id: 'history', label: 'Historial', icon: 'history' },
  { id: 'meet', label: 'Sala virtual', icon: 'video' },
];

const QUICK_ACTIONS = [
  {
    id: 'breath',
    title: 'Respira',
    detail: 'Ejercicio de 2 minutos para calmar la mente y bajar el estrés.',
    icon: 'heartPulse',
  },
  {
    id: 'journal',
    title: 'Registro diario',
    detail: 'Escribe cómo te sientes hoy para darle seguimiento a tu estado.',
    icon: 'file',
  },
  {
    id: 'tip',
    title: 'Consejo del día',
    detail: 'Mantén tus sesiones regulares y comparte tus avances con tu psicóloga.',
    icon: 'sparkles',
  },
];

function formatAppointmentDate(date) {
  return new Intl.DateTimeFormat('es-CO', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(date);
}

function relativeAppointmentDate(daysFromToday, hour, minute) {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + daysFromToday);
  date.setHours(hour, minute, 0, 0);
  return formatAppointmentDate(date);
}

function buildInitialAppointments() {
  return [
    {
      id: 1,
      date: relativeAppointmentDate(3, 10, 0),
      sortAt: 3,
      status: 'Confirmada',
      notes: 'Sesión regular de seguimiento',
      psychologist: 'Profesional de ejemplo',
      type: 'Virtual',
    },
    {
      id: 2,
      date: relativeAppointmentDate(10, 16, 0),
      sortAt: 10,
      status: 'Pendiente',
      notes: 'Revisión mensual y evaluación de progreso',
      psychologist: 'Profesional de ejemplo',
      type: 'Virtual',
    },
    {
      id: 3,
      date: relativeAppointmentDate(-5, 14, 0),
      sortAt: -5,
      status: 'Completada',
      notes: 'Terapia cognitivo-conductual para ansiedad',
      psychologist: 'Profesional de ejemplo',
      type: 'Virtual',
    },
    {
      id: 4,
      date: relativeAppointmentDate(-12, 11, 30),
      sortAt: -12,
      status: 'Completada',
      notes: 'Seguimiento y plan de tratamiento',
      psychologist: 'Profesional de ejemplo',
      type: 'Presencial',
    },
    {
      id: 5,
      date: relativeAppointmentDate(-20, 10, 0),
      sortAt: -20,
      status: 'Completada',
      notes: 'Primera consulta - evaluación inicial',
      psychologist: 'Profesional de ejemplo',
      type: 'Virtual',
    },
  ];
}

function statusTone(status) {
  if (status === 'Confirmada') return 'success';
  if (status === 'Pendiente') return 'warning';
  if (status === 'Solicitada') return 'info';
  return 'neutral';
}

function statusIcon(status) {
  if (status === 'Confirmada') return 'calendarCheck';
  if (status === 'Pendiente') return 'clock';
  if (status === 'Solicitada') return 'calendar';
  return 'checkCircle';
}

function ProgressRing({ value }) {
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="dashboard-page__progress">
      <svg className="dashboard-page__progress-ring" viewBox="0 0 84 84" aria-hidden="true" focusable="false">
        <circle className="dashboard-page__progress-track" cx="42" cy="42" r={radius} />
        <circle
          className="dashboard-page__progress-value"
          cx="42"
          cy="42"
          r={radius}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="dashboard-page__progress-label">
        <strong>{value}%</strong>
        <span>de avance</span>
      </div>
    </div>
  );
}

function AppointmentMeta({ appointment }) {
  if (!appointment.psychologist && !appointment.type) {
    return <span className="dashboard-page__appointment-meta">Pendiente de asignación</span>;
  }

  return (
    <span className="dashboard-page__appointment-meta">
      {appointment.psychologist || 'Profesional por confirmar'}
      {appointment.type ? ` · ${appointment.type}` : ''}
    </span>
  );
}

function PatientDashboard() {
  const [reason, setReason] = useState('');
  const [activeTab, setActiveTab] = useState('summary');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [requestNotice, setRequestNotice] = useState('');
  const [appointments, setAppointments] = useState(buildInitialAppointments);
  const noticeTimerRef = useRef(null);
  const { user, logout } = useAuth();

  useEffect(() => () => {
    if (noticeTimerRef.current) window.clearTimeout(noticeTimerRef.current);
  }, []);

  const dismissNotice = () => {
    if (noticeTimerRef.current) {
      window.clearTimeout(noticeTimerRef.current);
      noticeTimerRef.current = null;
    }
    setRequestNotice('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const newAppointment = {
      id: Date.now(),
      date: 'Por confirmar',
      sortAt: 99,
      status: 'Solicitada',
      notes: reason,
      psychologist: '',
      type: '',
    };

    setAppointments((current) => [newAppointment, ...current]);
    setReason('');
    setRequestNotice('Tu solicitud ha sido enviada. La psicóloga confirmará la fecha pronto.');
    if (noticeTimerRef.current) window.clearTimeout(noticeTimerRef.current);
    noticeTimerRef.current = window.setTimeout(() => {
      setRequestNotice('');
      noticeTimerRef.current = null;
    }, 6000);
  };

  const upcomingAppointments = appointments
    .filter((app) => app.status !== 'Completada')
    .slice()
    .sort((a, b) => (a.sortAt ?? 99) - (b.sortAt ?? 99));
  const pastAppointments = appointments
    .filter((app) => app.status === 'Completada')
    .slice()
    .sort((a, b) => (b.sortAt ?? -99) - (a.sortAt ?? -99));

  const nextSession = upcomingAppointments[0];
  const [nextSessionDate, nextSessionTime] = (nextSession?.date ?? 'Por confirmar').split(/,(?=[^,]*$)/);
  const stats = [
    { id: 'status', label: 'Estado', value: 'Activo', detail: 'Última sesión completada con éxito', icon: 'checkCircle' },
    { id: 'progress', label: 'Progreso', value: 'En seguimiento', detail: 'Mejorando semana a semana', icon: 'heartPulse', progress: 78 },
    { id: 'motivation', label: 'Motivación', value: 'Fantástico', detail: 'Revisa tus prácticas recomendadas', icon: 'sparkles' },
  ];

  return (
    <div className="dashboard-page dashboard-page--depth dashboard-page--patient">
      {isSidebarOpen && (
        <button
          type="button"
          className="dashboard-page__scrim"
          aria-label="Cerrar menú del panel"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <aside className={`dashboard-page__sidebar ${isSidebarOpen ? 'is-open' : ''}`}>
        <div className="dashboard-page__brand">
          <span className="dashboard-page__logo-chip">
            <img src={logo} alt="Logo de EquilibrIA" />
          </span>
          <span className="dashboard-page__brand-text">
            <strong>EquilibrIA</strong>
            <small>Salud mental</small>
          </span>
          <Button
            variant="ghost"
            size="sm"
            className="dashboard-page__sidebar-close"
            aria-label="Cerrar menú del panel"
            onClick={() => setIsSidebarOpen(false)}
          >
            <Icon name="x" size={18} />
          </Button>
        </div>

        <nav id="menu-paciente" className="dashboard-page__nav" aria-label="Secciones del panel del paciente">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`dashboard-page__nav-item ${activeTab === tab.id ? 'is-active' : ''}`}
              aria-current={activeTab === tab.id ? 'page' : undefined}
              onClick={() => {
                setActiveTab(tab.id);
                setIsSidebarOpen(false);
              }}
            >
              <Icon name={tab.icon} size={18} />
              <span className="dashboard-page__nav-label">{tab.label}</span>
              {tab.id === 'meet' && <Badge tone="example" className="dashboard-page__nav-badge">Próximamente</Badge>}
            </button>
          ))}
        </nav>

        <div className="dashboard-page__ambient-card ambient-depth-slot" aria-hidden="true">
          <Suspense fallback={<div className="ambient-depth ambient-depth--patient ambient-depth--fallback" aria-hidden="true" />}>
            <AmbientDepth variant="patient" />
          </Suspense>
        </div>

        <Button variant="secondary" className="dashboard-page__logout" onClick={logout}>
          <Icon name="logout" size={18} /> Cerrar sesión
        </Button>
      </aside>

      <header className="dashboard-page__topbar">
        <div className="dashboard-page__topbar-left">
          <Button
            variant="secondary"
            size="sm"
            className="dashboard-page__menu"
            aria-label="Abrir menú del panel"
            aria-expanded={isSidebarOpen}
            aria-controls="menu-paciente"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          >
            <Icon name="menu" size={20} />
          </Button>
          <span className="dashboard-page__topbar-title">Panel del paciente</span>
        </div>
        <div className="dashboard-page__user">
          <span className="dashboard-page__user-email">{user?.email?.split('@')[0]}</span>
          <span className="dashboard-page__user-state">
            <span className="dashboard-page__dot" aria-hidden="true" /> En línea
          </span>
          <span className="dashboard-page__avatar" aria-hidden="true">
            <Icon name="user" size={18} />
          </span>
        </div>
      </header>

      <main id="contenido" className="dashboard-page__main" key={activeTab}>
        {activeTab === 'summary' && (
          <div className="dashboard-page__tab-panel">
            <Card tone="navy" className="dashboard-page__hero dashboard-page__hero--welcome">
              <div className="dashboard-page__hero-copy">
                <h1>Bienvenido, Paciente de ejemplo</h1>
                <p>Tu espacio para gestionar citas, sentirte acompañado y ver tu progreso en salud mental.</p>
                <div className="dashboard-page__hero-actions">
                  <Button variant="secondary" className="dashboard-page__hero-cta" aria-disabled="true">
                    Ir a mi próxima sesión
                  </Button>
                </div>
              </div>
              <aside className="dashboard-page__next-session" aria-label="Próxima sesión">
                <p className="dashboard-page__next-label">Próxima sesión</p>
                <ul className="dashboard-page__next-list">
                  <li>
                    <Icon name="calendar" size={16} />
                    <span>{nextSessionDate.trim()}</span>
                  </li>
                  {nextSessionTime?.trim() && (
                    <li>
                      <Icon name="clock" size={16} />
                      <span>{nextSessionTime.trim()}</span>
                    </li>
                  )}
                  <li>
                    <Icon name="user" size={16} />
                    <span>{nextSession?.psychologist || 'Profesional por confirmar'}</span>
                  </li>
                </ul>
                <Badge tone={statusTone(nextSession?.status)} icon={statusIcon(nextSession?.status)}>
                  {nextSession?.status || 'Por confirmar'}
                </Badge>
              </aside>
            </Card>

            <div className="dashboard-page__section-head dashboard-page__section-head--compact">
              <div>
                <span className="dashboard-page__eyebrow">Resumen</span>
                <h2 className="dashboard-page__section-title">Tu avance y próximas acciones</h2>
                <p className="dashboard-page__section-note">Datos de ejemplo, no corresponden a información real.</p>
              </div>
            </div>

            <div className="dashboard-page__grid dashboard-page__grid--stats">
              {stats.map((stat) => (
                <article
                  key={stat.id}
                  className={`ui-card ui-card--soft dashboard-page__stat ${stat.featured ? 'dashboard-page__stat--featured' : ''}`}
                >
                  <div className="dashboard-page__stat-top">
                    <span className="dashboard-page__stat-icon">
                      <Icon name={stat.icon} size={18} />
                    </span>
                    <span className="dashboard-page__stat-label">{stat.label}</span>
                  </div>
                  <p className="dashboard-page__stat-value">{stat.value}</p>
                  <p className="dashboard-page__stat-detail">{stat.detail}</p>
                  {typeof stat.progress === 'number' && <ProgressRing value={stat.progress} />}
                </article>
              ))}
            </div>

            <div className="dashboard-page__section-head">
              <div>
                <span className="dashboard-page__eyebrow">Para tu bienestar</span>
                <h2 className="dashboard-page__section-title">Consejos y prácticas</h2>
                <p className="dashboard-page__section-note">Sugerencias informativas para acompañar tu proceso.</p>
              </div>
            </div>

            <div className="dashboard-page__grid dashboard-page__grid--tips">
              {QUICK_ACTIONS.map((action) => (
                <article key={action.id} className="ui-card ui-card--soft dashboard-page__quick dashboard-page__quick--tip">
                  <div className="dashboard-page__quick-top">
                    <span className="dashboard-page__stat-icon">
                      <Icon name={action.icon} size={18} />
                    </span>
                  </div>
                  <h3>{action.title}</h3>
                  <p>{action.detail}</p>
                </article>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'request' && (
          <div className="dashboard-page__tab-panel">
            <div className="dashboard-page__panel-head">
              <div>
                <span className="dashboard-page__eyebrow">Nueva solicitud</span>
                <h2 className="dashboard-page__section-title">Solicitar cita</h2>
                <p className="dashboard-page__section-note">Cuéntanos brevemente cómo te sientes o el motivo de la consulta.</p>
              </div>
            </div>

            <div className="dashboard-page__request-layout">
              <Card className="dashboard-page__request-card">
                <form className="dashboard-page__form" onSubmit={handleSubmit}>
                  <Field
                    label="Motivo de la consulta"
                    hint="Este prototipo no envía información a un servidor."
                    required
                  >
                    <textarea
                      value={reason}
                      onChange={(event) => setReason(event.target.value)}
                      placeholder="Ej: Hola doctora, me gustaría agendar para..."
                      rows="6"
                      required
                    />
                  </Field>
                  <div className="dashboard-page__form-actions">
                    <Button type="submit">
                      <Icon name="calendarCheck" size={18} /> Enviar solicitud
                    </Button>
                  </div>
                </form>
              </Card>

              <Card tone="soft" className="dashboard-page__request-aside">
                <span className="dashboard-page__aside-icon">
                  <Icon name="sparkles" size={20} />
                </span>
                <h3>¿Qué sigue después?</h3>
                <p>
                  Cuando envíes tu solicitud, la psicóloga revisará tu mensaje y te confirmará la fecha y el horario disponibles.
                </p>
                <ul className="dashboard-page__aside-list">
                  <li><Icon name="checkCircle" size={16} /> La psicóloga confirmará la fecha y el horario disponibles.</li>
                  <li><Icon name="clock" size={16} /> La fecha queda como “Por confirmar” hasta ese momento.</li>
                  <li><Icon name="shield" size={16} /> Comparte solo la información que te sientas cómodo contando.</li>
                </ul>
                <p className="dashboard-page__aside-note">Datos de ejemplo en este prototipo.</p>
              </Card>
            </div>

            {requestNotice && (
              <div className="dashboard-page__notice" role="status" aria-live="polite">
                <div className="dashboard-page__notice-body">
                  <span className="dashboard-page__notice-icon" aria-hidden="true">
                    <Icon name="checkCircle" size={20} />
                  </span>
                  <p>{requestNotice}</p>
                </div>
                <button type="button" className="dashboard-page__notice-close" onClick={dismissNotice} aria-label="Cerrar mensaje">
                  <Icon name="x" size={18} />
                </button>
              </div>
            )}
          </div>
        )}

        {activeTab === 'history' && (
          <div className="dashboard-page__tab-panel">
            <div className="dashboard-page__panel-head">
              <div>
                <span className="dashboard-page__eyebrow">Seguimiento</span>
                <h2 className="dashboard-page__section-title">Mis citas</h2>
                <p className="dashboard-page__section-note">Revisa tu historial y el estado de cada sesión. Datos de ejemplo.</p>
              </div>
            </div>

            <section className="dashboard-page__timeline-group" aria-labelledby="citas-proximas">
              <div className="dashboard-page__timeline-head">
                <h3 id="citas-proximas">Próximas</h3>
                <span className="dashboard-page__timeline-count">{upcomingAppointments.length}</span>
              </div>
              {upcomingAppointments.length === 0 ? (
                <p className="dashboard-page__empty">No tienes citas próximas por ahora.</p>
              ) : (
                <ol className="dashboard-page__timeline">
                  {upcomingAppointments.map((app) => (
                    <li key={app.id} className={`dashboard-page__timeline-item dashboard-page__timeline-item--${statusTone(app.status)}`}>
                      <span className="dashboard-page__timeline-marker" aria-hidden="true">
                        <Icon name={statusIcon(app.status)} size={16} />
                      </span>
                      <article className="ui-card ui-card--soft dashboard-page__appointment">
                        <div className="dashboard-page__appointment-head">
                          <div>
                            <p className="dashboard-page__appointment-date">{app.date}</p>
                            <AppointmentMeta appointment={app} />
                          </div>
                          <Badge tone={statusTone(app.status)} icon={statusIcon(app.status)}>{app.status}</Badge>
                        </div>
                        <p className="dashboard-page__appointment-notes">{app.notes}</p>
                      </article>
                    </li>
                  ))}
                </ol>
              )}
            </section>

            <section className="dashboard-page__timeline-group" aria-labelledby="citas-anteriores">
              <div className="dashboard-page__timeline-head">
                <h3 id="citas-anteriores">Anteriores</h3>
                <span className="dashboard-page__timeline-count">{pastAppointments.length}</span>
              </div>
              {pastAppointments.length === 0 ? (
                <p className="dashboard-page__empty">Aún no hay citas anteriores.</p>
              ) : (
                <ol className="dashboard-page__timeline">
                  {pastAppointments.map((app) => (
                    <li key={app.id} className={`dashboard-page__timeline-item dashboard-page__timeline-item--${statusTone(app.status)}`}>
                      <span className="dashboard-page__timeline-marker" aria-hidden="true">
                        <Icon name={statusIcon(app.status)} size={16} />
                      </span>
                      <article className="ui-card ui-card--soft dashboard-page__appointment">
                        <div className="dashboard-page__appointment-head">
                          <div>
                            <p className="dashboard-page__appointment-date">{app.date}</p>
                            <AppointmentMeta appointment={app} />
                          </div>
                          <Badge tone={statusTone(app.status)} icon={statusIcon(app.status)}>{app.status}</Badge>
                        </div>
                        <p className="dashboard-page__appointment-notes">{app.notes}</p>
                      </article>
                    </li>
                  ))}
                </ol>
              )}
            </section>
          </div>
        )}

        {activeTab === 'meet' && (
          <div className="dashboard-page__tab-panel">
            <Card tone="navy" className="dashboard-page__soon-panel">
              <div className="dashboard-page__soon-copy">
                <span className="dashboard-page__soon-icon"><Icon name="video" size={28} /></span>
                <span className="dashboard-page__eyebrow dashboard-page__eyebrow--light">Espacio de atención</span>
                <h2 className="dashboard-page__section-title dashboard-page__section-title--light">Consultorio virtual</h2>
                <p>Prepárate para tu próxima sesión en línea. La videollamada estará disponible próximamente.</p>
                <div className="dashboard-page__soon-meta">
                  <Badge tone="example">Próximamente</Badge>
                </div>
                <Button variant="secondary" className="dashboard-page__soon-cta" disabled>
                  Unirse a la videollamada
                </Button>
              </div>
              <div className="dashboard-page__soon-visual ambient-depth-slot" aria-hidden="true">
                <Suspense fallback={<div className="ambient-depth ambient-depth--patient ambient-depth--fallback" aria-hidden="true" />}>
                  <AmbientDepth variant="patient" />
                </Suspense>
              </div>
            </Card>
          </div>
        )}
      </main>

      <footer className="dashboard-page__footer">
        © 2026 EquilibrIA · Línea de emergencia: por confirmar con el cliente
      </footer>
    </div>
  );
}

export default PatientDashboard;
