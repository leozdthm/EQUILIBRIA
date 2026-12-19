import { lazy, Suspense, useState } from 'react';
import Badge from '../../shared/components/Badge';
import Button from '../../shared/components/Button';
import Card from '../../shared/components/Card';
import Icon from '../../shared/components/Icon';
import logo from '../../shared/assets/logo.jpeg';
import { useAuth } from '../auth/useAuth';

const EquilibriumOrb = lazy(() => import('../../shared/visuals/EquilibriumOrb'));

const TABS = [
  { id: 'home', label: 'Tablero', icon: 'dashboard' },
  { id: 'agenda', label: 'Agenda', icon: 'calendar' },
  { id: 'requests', label: 'Solicitudes', icon: 'bell' },
  { id: 'patients', label: 'Mis pacientes', icon: 'users' },
  { id: 'integrations', label: 'Integraciones', icon: 'shield' },
  { id: 'virtual', label: 'Consultorio virtual', icon: 'video' },
];

const VIRTUAL_CARDS = [
  { id: 'new', title: 'Nueva sesión', detail: 'Crear y compartir enlace de reunión', icon: 'video' },
  { id: 'records', title: 'Grabaciones', detail: 'Espacio para grabaciones de las sesiones', icon: 'file' },
  { id: 'settings', title: 'Configuración', detail: 'Audio, cámara y privacidad', icon: 'settings' },
];

function toISODate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function relativeDate(offsetDays) {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + offsetDays);
  return toISODate(date);
}

const INITIAL_APPOINTMENTS = [
  { id: 1, patient: 'Paciente de ejemplo 01', date: relativeDate(0), time: '10:00', timeLabel: '10:00 AM', type: 'Virtual', status: 'Confirmada' },
  { id: 2, patient: 'Paciente de ejemplo 02', date: relativeDate(0), time: '11:30', timeLabel: '11:30 AM', type: 'Presencial', status: 'Pendiente' },
  { id: 3, patient: 'Paciente de ejemplo 03', date: relativeDate(0), time: '15:00', timeLabel: '03:00 PM', type: 'Virtual', status: 'Solicitada' },
];

function statusTone(status) {
  if (status === 'Activo') return 'success';
  if (status === 'En pausa') return 'warning';
  return 'neutral';
}

function appointmentTone(status) {
  if (status === 'Confirmada') return 'success';
  if (status === 'Pendiente') return 'warning';
  if (status === 'Solicitada') return 'info';
  return 'neutral';
}

function appointmentIcon(status) {
  if (status === 'Confirmada') return 'checkCircle';
  if (status === 'Pendiente') return 'clock';
  if (status === 'Solicitada') return 'calendar';
  return 'history';
}

function PsychologistDashboard() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('home');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [appointments] = useState(INITIAL_APPOINTMENTS);
  const [notice, setNotice] = useState('');
  const [requests, setRequests] = useState([
    { id: 1, patient: 'paciente-ejemplo-1@ejemplo.com', reason: 'Solicitud urgente de ejemplo. Sin detalles clínicos. Datos ficticios.', date: relativeDate(-1), urgency: 'high' },
    { id: 2, patient: 'paciente-ejemplo-2@ejemplo.com', reason: 'Solicitud de seguimiento general. Sin detalles clínicos. Datos ficticios.', date: relativeDate(-2), urgency: 'medium' },
  ]);
  const [patients] = useState([
    { id: 1, name: 'Paciente de ejemplo 01', email: 'paciente01@ejemplo.com', phone: '+34 612 345 678', status: 'Activo', joinDate: relativeDate(-400), sessions: 8, notes: 'Seguimiento de ejemplo. Sin datos clínicos. Datos ficticios.' },
    { id: 2, name: 'Paciente de ejemplo 02', email: 'paciente02@ejemplo.com', phone: '+34 623 456 789', status: 'Activo', joinDate: relativeDate(-320), sessions: 12, notes: 'Sesión de seguimiento registrada en este prototipo. Datos ficticios.' },
    { id: 3, name: 'Paciente de ejemplo 03', email: 'paciente03@ejemplo.com', phone: '+34 634 567 890', status: 'Activo', joinDate: relativeDate(-260), sessions: 5, notes: 'Primera sesión registrada en este prototipo. Datos ficticios.' },
    { id: 4, name: 'Paciente de ejemplo 04', email: 'paciente04@ejemplo.com', phone: '+34 645 678 901', status: 'En pausa', joinDate: relativeDate(-520), sessions: 15, notes: 'Seguimiento pausado registrado en este prototipo. Datos ficticios.' },
    { id: 5, name: 'Paciente de ejemplo 05', email: 'paciente05@ejemplo.com', phone: '+34 656 789 012', status: 'Completado', joinDate: relativeDate(-600), sessions: 20, notes: 'Cierre de seguimiento registrado en este prototipo. Datos ficticios.' },
  ]);
  const [sessionHistory] = useState([
    { id: 1, patient: 'Paciente de ejemplo 01', date: relativeDate(-7), duration: '50 min', notes: 'Sesión registrada en este prototipo. Sin datos clínicos. Datos ficticios.' },
    { id: 2, patient: 'Paciente de ejemplo 02', date: relativeDate(-14), duration: '45 min', notes: 'Sesión de seguimiento registrada en este prototipo. Datos ficticios.' },
    { id: 3, patient: 'Paciente de ejemplo 05', date: relativeDate(-21), duration: '60 min', notes: 'Cierre de seguimiento registrado en este prototipo. Datos ficticios.' },
    { id: 4, patient: 'Paciente de ejemplo 03', date: relativeDate(-30), duration: '40 min', notes: 'Primera sesión registrada en este prototipo. Datos ficticios.' },
  ]);
  const [contacts] = useState([
    { id: 1, name: 'Paciente de ejemplo 01', lastContact: relativeDate(-2), method: 'Mensaje', phone: '+34 612 345 678' },
    { id: 2, name: 'Paciente de ejemplo 02', lastContact: relativeDate(-4), method: 'Llamada', phone: '+34 623 456 789' },
    { id: 3, name: 'Paciente de ejemplo 04', lastContact: relativeDate(-12), method: 'Email', phone: '+34 645 678 901' },
  ]);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState('');
  const [modalPatient, setModalPatient] = useState(null);

  const openModal = (type, patient) => {
    setModalType(type);
    setModalPatient(patient);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setModalType('');
    setModalPatient(null);
  };

  const handleAction = (id, action) => {
    setNotice(`${action} registrado para la solicitud ${id} en este prototipo. Sin cambios fuera de memoria.`);
    setRequests(requests.filter((req) => req.id !== id));
  };

  return (
    <div className="dashboard-page dashboard-page--psychologist dashboard-page--depth">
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
            <small>Portal especialista</small>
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

        <nav id="menu-psicologa" className="dashboard-page__nav" aria-label="Secciones del panel de la psicóloga">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`dashboard-page__nav-item ${activeTab === tab.id ? 'is-active' : ''}`}
              aria-current={activeTab === tab.id ? 'page' : undefined}
              onClick={() => { setActiveTab(tab.id); setIsSidebarOpen(false); }}
            >
              <Icon name={tab.icon} size={18} />
              <span className="dashboard-page__nav-label">{tab.label}</span>
              {tab.id === 'requests' && requests.length > 0 && (
                <Badge tone="warning" className="dashboard-page__nav-badge">{requests.length}</Badge>
              )}
              {tab.id === 'virtual' && <Badge tone="example" className="dashboard-page__nav-badge">Próximamente</Badge>}
            </button>
          ))}
        </nav>

        <div className="dashboard-page__ambient-card ambient-depth-slot" aria-hidden="true">
          <Suspense fallback={<div className="eq-orb eq-orb--fallback" aria-hidden="true" />}>
            <EquilibriumOrb />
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
            aria-controls="menu-psicologa"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          >
            <Icon name="menu" size={20} />
          </Button>
          <span className="dashboard-page__topbar-title">Portal especialista</span>
        </div>
        <div className="dashboard-page__user">
          <span className="dashboard-page__user-email">{user?.email}</span>
          <span className="dashboard-page__avatar" aria-hidden="true"><Icon name="user" size={18} /></span>
        </div>
      </header>

      <main id="contenido" className="dashboard-page__main">
        {activeTab === 'home' && (
          <div className="dashboard-page__tab-panel">
            <Card className="dashboard-page__hero dashboard-page__hero--compact">
              <div className="dashboard-page__hero-head psych-hero-head">
                <div className="psych-hero-copy">
                  <span className="dashboard-page__eyebrow">Panel especialista</span>
                  <h1>Bienvenida, Especialista de ejemplo</h1>
                  <p>Visión rápida de pacientes, solicitudes y sesiones del día.</p>
                </div>
                <Button variant="secondary" className="psych-hero-cta" onClick={() => setActiveTab('agenda')}>
                  Ver agenda completa <Icon name="arrowRight" size={18} />
                </Button>
              </div>
              <Badge tone="example" icon="alert" className="dashboard-page__example-pill">Datos ficticios</Badge>
            </Card>

            <section className="psych-agenda" aria-labelledby="proximas-citas-hoy">
              <div className="dashboard-page__panel-head">
                <div>
                  <span className="dashboard-page__eyebrow">Agenda de hoy</span>
                  <h2 id="proximas-citas-hoy" className="dashboard-page__section-title">Próximas citas hoy</h2>
                  <p className="dashboard-page__section-note">Tres citas de ejemplo relativas al día actual.</p>
                </div>
              </div>
              <div className="psych-agenda-list">
                {appointments.map((appointment) => (
                  <article
                    key={appointment.id}
                    className={`ui-card dashboard-page__appointment dashboard-page__timeline-item--${appointmentTone(appointment.status)}`}
                  >
                    <div className="dashboard-page__appointment-head">
                      <div>
                        <p className="dashboard-page__appointment-date">{appointment.patient}</p>
                        <p className="dashboard-page__appointment-meta">
                          {appointment.timeLabel} · {appointment.type}
                        </p>
                      </div>
                      <Badge tone={appointmentTone(appointment.status)} icon={appointmentIcon(appointment.status)}>
                        {appointment.status}
                      </Badge>
                    </div>
                    <div className="dashboard-page__button-row psych-appointment-actions">
                      <Button variant="secondary" size="sm" onClick={() => setActiveTab('agenda')}>
                        <Icon name="clipboard" size={16} /> Ver detalle
                      </Button>
                      <Badge tone="example">Próximamente</Badge>
                      <Button variant="secondary" size="sm" aria-disabled="true">
                        <Icon name="video" size={16} /> Iniciar videollamada
                      </Button>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="psych-metrics" aria-label="Indicadores del panel">
              <div className="dashboard-page__grid">
                <article className="ui-card ui-card--soft dashboard-page__stat">
                  <span className="dashboard-page__stat-icon"><Icon name="users" size={18} /></span>
                  <span className="dashboard-page__stat-label">Pacientes activos</span>
                  <strong>{patients.filter((patient) => patient.status === 'Activo').length}</strong>
                  <p>Accede al listado rápido de pacientes</p>
                </article>
                <article className="ui-card ui-card--soft dashboard-page__stat">
                  <span className="dashboard-page__stat-icon"><Icon name="calendar" size={18} /></span>
                  <span className="dashboard-page__stat-label">Citas hoy</span>
                  <strong>{appointments.filter((appointment) => appointment.date === relativeDate(0)).length}</strong>
                  <p>Revisa tus próximas sesiones del día</p>
                </article>
                <article className="ui-card ui-card--soft dashboard-page__stat">
                  <span className="dashboard-page__stat-icon"><Icon name="bell" size={18} /></span>
                  <span className="dashboard-page__stat-label">Solicitudes</span>
                  <strong>{requests.length}</strong>
                  <p>Solicitudes pendientes por revisar</p>
                </article>
                <article className="ui-card ui-card--soft dashboard-page__stat">
                  <span className="dashboard-page__stat-icon"><Icon name="history" size={18} /></span>
                  <span className="dashboard-page__stat-label">Total sesiones</span>
                  <strong>{patients.reduce((sum, patient) => sum + patient.sessions, 0)}</strong>
                  <p>Sesiones registradas en tu historial</p>
                </article>
              </div>
            </section>
          </div>
        )}

        {activeTab === 'agenda' && (
          <div className="dashboard-page__tab-panel">
            <Card>
              <div className="dashboard-page__panel-head">
                <div>
                  <span className="dashboard-page__eyebrow">Agenda</span>
                  <h2 className="dashboard-page__section-title">Agenda</h2>
                  <p className="dashboard-page__section-note">Próximamente.</p>
                </div>
                <Badge tone="example" className="dashboard-page__example-pill">Datos ficticios</Badge>
              </div>
            </Card>
          </div>
        )}

        {activeTab === 'requests' && (
          <div className="dashboard-page__tab-panel">
            <Card>
              <div className="dashboard-page__panel-head">
                <div>
                  <span className="dashboard-page__eyebrow">Bandeja de entrada</span>
                  <h2 className="dashboard-page__section-title">Solicitudes pendientes</h2>
                  <p className="dashboard-page__section-note">Gestiona solicitudes y prioriza urgentes.</p>
                </div>
                <Badge tone="example" className="dashboard-page__example-pill">{requests.length} ficticias</Badge>
              </div>
              <div className="dashboard-page__list">
                {requests.length === 0 ? (
                  <p>No hay solicitudes pendientes.</p>
                ) : (
                  requests.map((req) => (
                    <article key={req.id} className="ui-card ui-card--soft dashboard-page__request">
                      <div className="dashboard-page__appointment-head">
                        <div>
                          <h3>{req.patient}</h3>
                          <p>{req.reason}</p>
                        </div>
                        <Badge tone={req.urgency === 'high' ? 'error' : 'warning'}>
                          {req.urgency === 'high' ? 'Urgente' : 'Pendiente'}
                        </Badge>
                      </div>
                      <div className="dashboard-page__request-foot">
                        <span>Solicitado: {req.date}</span>
                        <div className="dashboard-page__button-row">
                          <Button size="sm" onClick={() => handleAction(req.id, 'Aceptar')}>
                            <Icon name="check" size={16} /> Aceptar
                          </Button>
                          <Button variant="secondary" size="sm" onClick={() => handleAction(req.id, 'Rechazar')}>
                            <Icon name="x" size={16} /> Rechazar
                          </Button>
                        </div>
                      </div>
                    </article>
                  ))
                )}
              </div>
            </Card>
          </div>
        )}

        {activeTab === 'patients' && (
          <div className="dashboard-page__tab-panel">
            <Card>
              <div className="dashboard-page__panel-head">
                <div>
                  <span className="dashboard-page__eyebrow">Seguimiento</span>
                  <h2 className="dashboard-page__section-title">Mis pacientes</h2>
                  <p className="dashboard-page__section-note">Acciones rápidas y resumen clínico de cada paciente.</p>
                </div>
                <Badge tone="example" className="dashboard-page__example-pill">{patients.length} ficticios</Badge>
              </div>
              <div className="dashboard-page__list">
                {patients.map((patient) => (
                  <article key={patient.id} className="ui-card ui-card--soft dashboard-page__request">
                    <div className="dashboard-page__appointment-head">
                      <div>
                        <h3>
                          {patient.name} <Badge tone={statusTone(patient.status)}>{patient.status}</Badge>
                        </h3>
                        <p>Sesiones: <strong>{patient.sessions}</strong> · Desde: {patient.joinDate}</p>
                        <p>{patient.notes}</p>
                      </div>
                    </div>
                    <div className="dashboard-page__request-foot">
                      <span>{patient.email}</span>
                      <div className="dashboard-page__button-row">
                        <Button variant="secondary" size="sm" onClick={() => openModal('history', patient)}>
                          <Icon name="clipboard" size={16} /> Historial
                        </Button>
                        <Button variant="secondary" size="sm" onClick={() => openModal('contact', patient)}>
                          <Icon name="message" size={16} /> Contactar
                        </Button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </Card>
          </div>
        )}

        {activeTab === 'integrations' && (
          <div className="dashboard-page__tab-panel">
            <Card>
              <div className="dashboard-page__panel-head">
                <div>
                  <span className="dashboard-page__eyebrow">Conexiones</span>
                  <h2 className="dashboard-page__section-title">Integraciones</h2>
                  <p className="dashboard-page__section-note">Próximamente.</p>
                </div>
                <Badge tone="example" className="dashboard-page__example-pill">Datos ficticios</Badge>
              </div>
            </Card>
          </div>
        )}

        {activeTab === 'virtual' && (
          <div className="dashboard-page__tab-panel">
            <Card tone="navy" className="dashboard-page__soon-panel">
              <span className="dashboard-page__soon-icon"><Icon name="video" size={32} /></span>
              <h2 className="dashboard-page__section-title dashboard-page__section-title--light">Consultorio virtual</h2>
              <p>Herramientas para gestionar tus sesiones online.</p>
              <Badge tone="example">Próximamente</Badge>
              <div className="dashboard-page__grid dashboard-page__grid--soon">
                {VIRTUAL_CARDS.map((item) => (
                  <article key={item.id} className="ui-card dashboard-page__soon-card">
                    <span className="dashboard-page__stat-icon"><Icon name={item.icon} size={18} /></span>
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                    <Button variant="secondary" size="sm" aria-disabled="true">Próximamente</Button>
                  </article>
                ))}
              </div>
            </Card>
          </div>
        )}

        {notice && (
          <div className="dashboard-page__notice" role="status">
            <span className="dashboard-page__notice-icon"><Icon name="checkCircle" size={20} /></span>
            <p>{notice}</p>
            <Button
              variant="ghost"
              size="sm"
              className="dashboard-page__notice-close"
              aria-label="Cerrar confirmación"
              onClick={() => setNotice('')}
            >
              <Icon name="x" size={18} />
            </Button>
          </div>
        )}
      </main>

      {modalOpen && (
        <div className="dashboard-page__modal-wrap">
          <button
            type="button"
            className="dashboard-page__scrim dashboard-page__scrim--modal"
            aria-label="Cerrar ventana"
            onClick={closeModal}
          />
          <div
            className="ui-card dashboard-page__modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="titulo-modal"
          >
            <div className="dashboard-page__modal-head">
              <h2 id="titulo-modal">
                {modalType === 'history'
                  ? `Historial — ${modalPatient?.name}`
                  : `Contacto — ${modalPatient?.name}`}
              </h2>
              <Button
                variant="ghost"
                size="sm"
                aria-label="Cerrar ventana"
                onClick={closeModal}
              >
                <Icon name="x" size={18} />
              </Button>
            </div>

            {modalType === 'history' && (
              <div className="dashboard-page__list">
                {sessionHistory.filter((session) => session.patient === modalPatient?.name).length === 0 ? (
                  <p>No hay sesiones en el historial para este paciente.</p>
                ) : (
                  sessionHistory
                    .filter((session) => session.patient === modalPatient?.name)
                    .map((session) => (
                      <article key={session.id} className="ui-card ui-card--soft dashboard-page__request">
                        <div className="dashboard-page__appointment-head">
                          <div>
                            <span className="dashboard-page__appointment-date">
                              {session.date} · {session.duration}
                            </span>
                            <p>Paciente: {session.patient}</p>
                          </div>
                          <Button variant="secondary" size="sm" aria-disabled="true">Ver detalle</Button>
                        </div>
                        <p>{session.notes}</p>
                      </article>
                    ))
                )}
              </div>
            )}

            {modalType === 'contact' && (
              <div className="dashboard-page__list">
                <div className="dashboard-page__appointment-head">
                  <div>
                    <h3>{modalPatient?.name}</h3>
                    <p>{modalPatient?.email}</p>
                    <p>{contacts.find((contact) => contact.name === modalPatient?.name)?.phone || 'Sin teléfono'}</p>
                  </div>
                  <div className="dashboard-page__button-row">
                    <Button size="sm" aria-disabled="true"><Icon name="message" size={16} /> Mensajear</Button>
                    <Button variant="secondary" size="sm" aria-disabled="true"><Icon name="user" size={16} /> Llamar</Button>
                  </div>
                </div>
                <h3>Últimos contactos</h3>
                <ul className="dashboard-page__contacts">
                  {contacts.filter((contact) => contact.name === modalPatient?.name).map((contact) => (
                    <li key={contact.id}>{contact.method} · {contact.lastContact} · {contact.phone}</li>
                  ))}
                  {contacts.filter((contact) => contact.name === modalPatient?.name).length === 0 && (
                    <li>No hay registros</li>
                  )}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}

      <footer className="dashboard-page__footer">
        © 2026 EquilibrIA · Línea de emergencia: por confirmar con el cliente
      </footer>
    </div>
  );
}

export default PsychologistDashboard;
