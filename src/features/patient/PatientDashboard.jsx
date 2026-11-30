import { lazy, Suspense, useState } from 'react';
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

const STATS = [
  { id: 'next', label: 'Próxima sesión', value: '20 Nov, 10:00 AM', detail: 'Con profesional de ejemplo', icon: 'calendarCheck' },
  { id: 'status', label: 'Estado', value: 'Activo', detail: 'Última sesión completada con éxito', icon: 'checkCircle' },
  { id: 'progress', label: 'Progreso', value: '78%', detail: 'Mejorando semana a semana', icon: 'heartPulse' },
  { id: 'motivation', label: 'Motivación', value: 'Fantástico', detail: 'Revisa tus prácticas recomendadas', icon: 'sparkles' },
];

const QUICK_ACTIONS = [
  { id: 'breath', title: 'Respira', detail: 'Ejercicio de 2 minutos para calmar la mente y bajar el estrés.', icon: 'heartPulse' },
  { id: 'journal', title: 'Registro diario', detail: 'Escribe cómo te sientes hoy para darle seguimiento a tu estado.', icon: 'file' },
  { id: 'tip', title: 'Consejo del día', detail: 'Mantén tus sesiones regulares y comparte tus avances con tu psicóloga.', icon: 'sparkles' },
];

function statusTone(status) {
  if (status === 'Confirmada') return 'success';
  if (status === 'Pendiente') return 'warning';
  if (status === 'Solicitada') return 'info';
  return 'neutral';
}

function PatientDashboard() {
  const [reason, setReason] = useState('');
  const [activeTab, setActiveTab] = useState('summary');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [appointments, setAppointments] = useState([
    { id: 1, date: '2024-06-15 10:00 AM', status: 'Confirmada', notes: 'Sesión regular de seguimiento', psychologist: 'Profesional de ejemplo', type: 'Presencial' },
    { id: 2, date: '2024-06-22 04:00 PM', status: 'Confirmada', notes: 'Terapia cognitivo-conductual para ansiedad', psychologist: 'Profesional de ejemplo', type: 'Virtual' },
    { id: 3, date: '2024-06-29 02:00 PM', status: 'Pendiente', notes: 'Revisión mensual y evaluación de progreso', psychologist: 'Profesional de ejemplo', type: 'Virtual' },
    { id: 4, date: '2024-05-18 11:30 AM', status: 'Completada', notes: 'Primera consulta - evaluación inicial', psychologist: 'Profesional de ejemplo', type: 'Virtual' },
    { id: 5, date: '2024-05-25 03:00 PM', status: 'Completada', notes: 'Seguimiento y plan de tratamiento', psychologist: 'Profesional de ejemplo', type: 'Presencial' },
  ]);
  const { user, logout } = useAuth();

  const handleSubmit = (event) => {
    event.preventDefault();

    const newAppointment = {
      id: Date.now(),
      date: 'Por confirmar',
      status: 'Solicitada',
      notes: reason,
    };

    setAppointments([newAppointment, ...appointments]);
    alert('Tu solicitud ha sido enviada. La psicóloga confirmará la fecha pronto.');
    setReason('');
  };

  return (
    <div className="dashboard-page dashboard-page--depth">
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
              onClick={() => { setActiveTab(tab.id); setIsSidebarOpen(false); }}
            >
              <Icon name={tab.icon} size={18} />
              <span>{tab.label}</span>
              {tab.id === 'meet' && <Badge tone="example">Próximamente</Badge>}
            </button>
          ))}
        </nav>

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
          <span className="dashboard-page__avatar" aria-hidden="true"><Icon name="user" size={18} /></span>
        </div>
      </header>

      <main id="contenido" className="dashboard-page__main">
        {activeTab === 'summary' && (
          <Card className="dashboard-page__hero">
            <div className="dashboard-page__hero-head">
              <div>
                <span className="dashboard-page__eyebrow">Panel paciente</span>
                <h1>Bienvenido, Paciente de ejemplo</h1>
                <p>Tu espacio para gestionar citas, sentirte acompañado y ver tu progreso en salud mental.</p>
              </div>
              <Button variant="secondary" aria-disabled="true">
                Ir a mi próxima sesión
              </Button>
            </div>

            <div className="dashboard-page__visual-slot ambient-depth-slot" aria-hidden="true">
              <Suspense fallback={<div className="ambient-depth ambient-depth--patient ambient-depth--fallback" aria-hidden="true" />}>
                <AmbientDepth variant="patient" />
              </Suspense>
            </div>

            <div className="dashboard-page__example">
              <Badge tone="example" icon="alert">Datos ficticios</Badge>
              <p>Los valores de este resumen son de ejemplo y no corresponden a información real.</p>
            </div>

            <div className="dashboard-page__grid">
              {STATS.map((stat) => (
                <article key={stat.id} className="ui-card ui-card--soft dashboard-page__stat">
                  <span className="dashboard-page__stat-icon"><Icon name={stat.icon} size={18} /></span>
                  <span className="dashboard-page__stat-label">{stat.label}</span>
                  <strong>{stat.value}</strong>
                  <p>{stat.detail}</p>
                </article>
              ))}
            </div>

            <h2 className="dashboard-page__subheading">Accesos rápidos</h2>
            <div className="dashboard-page__grid">
              {QUICK_ACTIONS.map((action) => (
                <article key={action.id} className="ui-card dashboard-page__quick">
                  <span className="dashboard-page__stat-icon"><Icon name={action.icon} size={18} /></span>
                  <h3>{action.title}</h3>
                  <p>{action.detail}</p>
                </article>
              ))}
            </div>
          </Card>
        )}

        {activeTab === 'request' && (
          <Card>
            <div className="dashboard-page__panel-head">
              <div>
                <span className="dashboard-page__eyebrow">Nueva solicitud</span>
                <h2>Solicitar cita</h2>
                <p>Cuéntanos brevemente cómo te sientes o el motivo de la consulta.</p>
              </div>
              <Badge tone="info" icon="lock">Rápido y seguro</Badge>
            </div>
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
              <Button type="submit" fullWidth>
                <Icon name="calendarCheck" size={18} /> Enviar solicitud
              </Button>
            </form>
          </Card>
        )}

        {activeTab === 'history' && (
          <Card>
            <div className="dashboard-page__panel-head">
              <div>
                <span className="dashboard-page__eyebrow">Seguimiento</span>
                <h2>Mis citas</h2>
                <p>Revisa tu historial y el estado de cada sesión.</p>
              </div>
              <Badge tone="example">{appointments.length} registros ficticios</Badge>
            </div>
            <div className="dashboard-page__list">
              {appointments.length === 0 ? (
                <p>No tienes citas programadas.</p>
              ) : (
                appointments.map((app) => (
                  <article key={app.id} className="ui-card ui-card--soft dashboard-page__appointment">
                    <div className="dashboard-page__appointment-head">
                      <div>
                        <span className="dashboard-page__appointment-date">{app.date}</span>
                        <span className="dashboard-page__appointment-meta">
                          {app.psychologist} · {app.type}
                        </span>
                      </div>
                      <Badge tone={statusTone(app.status)}>{app.status}</Badge>
                    </div>
                    <p className="dashboard-page__appointment-notes">{app.notes}</p>
                  </article>
                ))
              )}
            </div>
          </Card>
        )}

        {activeTab === 'meet' && (
          <Card tone="navy" className="dashboard-page__soon-panel">
            <span className="dashboard-page__soon-icon"><Icon name="video" size={32} /></span>
            <h2>Consultorio virtual</h2>
            <p>Prepárate para tu próxima sesión online con toda la información importante.</p>
            <Badge tone="example">Próximamente</Badge>
            <Button variant="secondary" disabled>Unirse a la videollamada</Button>
          </Card>
        )}
      </main>

      <footer className="dashboard-page__footer">
        © 2026 EquilibrIA · Línea de emergencia: por confirmar con el cliente
      </footer>
    </div>
  );
}

export default PatientDashboard;
