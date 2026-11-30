import { lazy, Suspense, useState } from 'react';
import Badge from '../../shared/components/Badge';
import Button from '../../shared/components/Button';
import Card from '../../shared/components/Card';
import Icon from '../../shared/components/Icon';
import logo from '../../shared/assets/logo.jpeg';
import { useAuth } from '../auth/useAuth';

const AmbientDepth = lazy(() => import('../../shared/visuals/AmbientDepth'));

const TABS = [
  { id: 'home', label: 'Tablero', icon: 'dashboard' },
  { id: 'requests', label: 'Solicitudes', icon: 'bell' },
  { id: 'patients', label: 'Mis pacientes', icon: 'users' },
  { id: 'virtual', label: 'Consultorio virtual', icon: 'video' },
];

const VIRTUAL_CARDS = [
  { id: 'new', title: 'Nueva sesión', detail: 'Crear y compartir enlace de reunión', icon: 'video' },
  { id: 'records', title: 'Grabaciones', detail: 'Espacio para grabaciones de las sesiones', icon: 'file' },
  { id: 'settings', title: 'Configuración', detail: 'Audio, cámara y privacidad', icon: 'settings' },
];

function statusTone(status) {
  if (status === 'Activo') return 'success';
  if (status === 'En pausa') return 'warning';
  return 'neutral';
}

function PsychologistDashboard() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('home');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [requests, setRequests] = useState([
    { id: 1, patient: 'paciente-ejemplo-1@ejemplo.com', reason: 'Ansiedad severa en el trabajo y problemas de sueño. Solicito ayuda urgente.', date: '2024-06-10', urgency: 'high' },
    { id: 2, patient: 'paciente-ejemplo-2@ejemplo.com', reason: 'Consulta inicial para terapia de pareja. Problemas de comunicación.', date: '2024-06-11', urgency: 'medium' },
  ]);
  const [patients] = useState([
    { id: 1, name: 'Paciente de ejemplo 01', email: 'paciente01@ejemplo.com', phone: '+34 612 345 678', status: 'Activo', joinDate: '2024-01-15', sessions: 8, notes: 'Depresión moderada. Mejora evidente en últimas sesiones.' },
    { id: 2, name: 'Paciente de ejemplo 02', email: 'paciente02@ejemplo.com', phone: '+34 623 456 789', status: 'Activo', joinDate: '2024-02-20', sessions: 12, notes: 'Terapia de ansiedad. Cumple bien con ejercicios recomendados.' },
    { id: 3, name: 'Paciente de ejemplo 03', email: 'paciente03@ejemplo.com', phone: '+34 634 567 890', status: 'Activo', joinDate: '2024-03-10', sessions: 5, notes: 'Primera etapa de tratamiento. Cliente motivado.' },
    { id: 4, name: 'Paciente de ejemplo 04', email: 'paciente04@ejemplo.com', phone: '+34 645 678 901', status: 'En pausa', joinDate: '2023-11-05', sessions: 15, notes: 'Pausó por razones laborales. Retoma en julio.' },
    { id: 5, name: 'Paciente de ejemplo 05', email: 'paciente05@ejemplo.com', phone: '+34 656 789 012', status: 'Completado', joinDate: '2023-08-22', sessions: 20, notes: 'Alta satisfactoria. Habilidades de afrontamiento consolidadas.' },
  ]);
  const [sessionHistory] = useState([
    { id: 1, patient: 'Paciente de ejemplo 01', date: '2024-05-18', duration: '50 min', notes: 'Evaluación inicial. Plan de tratamiento iniciado.' },
    { id: 2, patient: 'Paciente de ejemplo 02', date: '2024-05-25', duration: '45 min', notes: 'Revisión de ejercicios de exposición. Buen progreso.' },
    { id: 3, patient: 'Paciente de ejemplo 05', date: '2024-04-12', duration: '60 min', notes: 'Cierre de caso, habilidades consolidadas.' },
    { id: 4, patient: 'Paciente de ejemplo 03', date: '2024-03-30', duration: '40 min', notes: 'Primera sesión de terapia breve centrada en solución.' },
  ]);
  const [contacts] = useState([
    { id: 1, name: 'Paciente de ejemplo 01', lastContact: '2024-06-12', method: 'Mensaje', phone: '+34 612 345 678' },
    { id: 2, name: 'Paciente de ejemplo 02', lastContact: '2024-06-10', method: 'Llamada', phone: '+34 623 456 789' },
    { id: 3, name: 'Paciente de ejemplo 04', lastContact: '2024-05-01', method: 'Email', phone: '+34 645 678 901' },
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
    alert(`Has seleccionado: ${action} para la solicitud ${id}`);
    setRequests(requests.filter((req) => req.id !== id));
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
              <span>{tab.label}</span>
              {tab.id === 'requests' && requests.length > 0 && (
                <Badge tone="warning">{requests.length}</Badge>
              )}
              {tab.id === 'virtual' && <Badge tone="example">Próximamente</Badge>}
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
          <Card className="dashboard-page__hero">
            <div className="dashboard-page__hero-head">
              <div>
                <span className="dashboard-page__eyebrow">Panel especialista</span>
                <h1>Bienvenida, Especialista de ejemplo</h1>
                <p>Visión rápida de pacientes, solicitudes y sesiones del día.</p>
              </div>
              <Button variant="secondary" aria-disabled="true">Ver agenda completa</Button>
            </div>

            <div className="dashboard-page__visual-slot dashboard-page__visual-slot--psychologist ambient-depth-slot" aria-hidden="true">
              <Suspense fallback={<div className="ambient-depth ambient-depth--psychologist ambient-depth--fallback" aria-hidden="true" />}>
                <AmbientDepth variant="psychologist" />
              </Suspense>
            </div>

            <div className="dashboard-page__example">
              <Badge tone="example" icon="alert">Datos ficticios</Badge>
              <p>Los listados y conteos son ejemplos del prototipo, no información real.</p>
            </div>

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
                <strong>3</strong>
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

            <h2 className="dashboard-page__subheading">Próximas citas hoy</h2>
            <article className="ui-card dashboard-page__appointment">
              <div className="dashboard-page__appointment-head">
                <div>
                  <span className="dashboard-page__appointment-date">Paciente de ejemplo 01</span>
                  <span className="dashboard-page__appointment-meta">10:00 AM · Virtual</span>
                </div>
                <div className="dashboard-page__appointment-actions">
                  <Badge tone="example">Próximamente</Badge>
                  <Button variant="secondary" size="sm" disabled>
                    <Icon name="video" size={16} /> Iniciar
                  </Button>
                </div>
              </div>
            </article>
          </Card>
        )}

        {activeTab === 'requests' && (
          <Card>
            <div className="dashboard-page__panel-head">
              <div>
                <span className="dashboard-page__eyebrow">Bandeja de entrada</span>
                <h2>Solicitudes pendientes</h2>
                <p>Gestiona solicitudes y prioriza urgentes.</p>
              </div>
              <Badge tone="example">{requests.length} ficticias</Badge>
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
        )}

        {activeTab === 'patients' && (
          <Card>
            <div className="dashboard-page__panel-head">
              <div>
                <span className="dashboard-page__eyebrow">Seguimiento</span>
                <h2>Mis pacientes</h2>
                <p>Acciones rápidas y resumen clínico de cada paciente.</p>
              </div>
              <Badge tone="example">{patients.length} ficticios</Badge>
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
        )}

        {activeTab === 'virtual' && (
          <Card tone="navy" className="dashboard-page__soon-panel">
            <span className="dashboard-page__soon-icon"><Icon name="video" size={32} /></span>
            <h2>Consultorio virtual</h2>
            <p>Herramientas para gestionar tus sesiones online.</p>
            <Badge tone="example">Próximamente</Badge>
            <div className="dashboard-page__grid dashboard-page__grid--soon">
              {VIRTUAL_CARDS.map((item) => (
                <article key={item.id} className="ui-card dashboard-page__soon-card">
                  <span className="dashboard-page__stat-icon"><Icon name={item.icon} size={18} /></span>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                  <Button variant="secondary" size="sm" disabled>Próximamente</Button>
                </article>
              ))}
            </div>
          </Card>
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
                          <Button variant="secondary" size="sm" disabled>Ver detalle</Button>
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
                    <Button size="sm" disabled><Icon name="message" size={16} /> Mensajear</Button>
                    <Button variant="secondary" size="sm" disabled><Icon name="user" size={16} /> Llamar</Button>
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
